// utils/customFetch.ts
import axios from "axios";
import APIKeyModel from "../models/APIKey";

const resolvedOrgId =
  process.env.NEXT_PUBLIC_ORGANIZATION_ID ??
  process.env.ORGANIZATION_ID;

if (!resolvedOrgId) {
  throw new Error(
    "Missing organization id. Set NEXT_PUBLIC_ORGANIZATION_ID (and optionally ORGANIZATION_ID) in your environment."
  );
}

const ORG_ID: string = resolvedOrgId;
const API_BASE = process.env.NEXT_PUBLIC_API_URL as string;

async function getLocalApiKey(): Promise<string> {
  let apiKeyModel = new APIKeyModel();
  apiKeyModel = await apiKeyModel.getInstance();
  return apiKeyModel.apikey || "";
}

async function setLocalApiKey(newKey: string) {
  const apiKeyModel = new APIKeyModel();
  apiKeyModel.apikey = newKey;
  await apiKeyModel.mergeWithDB({ apikey: newKey });
}

async function refreshApiKey(oldKey: string): Promise<string | null> {
  try {
    console.log("[refreshApiKey] Attempting to refresh API key");

    const url = `${API_BASE}/auth/refresh-key`;
    const r = await axios.post(
      url,
      {},
      {
        headers: {
          id: ORG_ID,
          Authorization: `Bearer ${oldKey}`,
        },
        timeout: 15000,
      }
    );
    const fresh = r.data?.apikey as string | undefined;
    if (fresh) {
      await setLocalApiKey(fresh);
      return fresh;
    }
    return null;
  } catch (err: any) {
    // 401 یعنی نه کلید فعلی بوده نه قدیمی معتبر
    console.error("[refreshApiKey] failed", {
      status: err?.response?.status,
      data: err?.response?.data,
      message: err?.message,
    });
    return null;
  }
}

// کمک‌تابع برای استخراج هدرهای expire و تصمیم رفرش پیش‌دستانه
function shouldProactiveRefresh(expiresAtHeader?: string | null): boolean {
  if (!expiresAtHeader) return false;
  const expiresAt = Number(expiresAtHeader);
  if (!Number.isFinite(expiresAt)) return false;
  const remaining = expiresAt - Date.now();
  // اگر کمتر از 12 ساعت مانده بود، رفرش کن
  return remaining < 12 * 60 * 60 * 1000;
}

export const customFetch = async (
  pathName: string,
  body?: Partial<{}>
): Promise<any> => {
  const url = API_BASE + pathName;

  const doGet = async (apiKey: string) => {
    const res = await fetch(url, {
      method: "GET",
      cache: "no-cache",
      headers: {
        id: ORG_ID,
        Authorization: `Bearer ${apiKey}`,
      },
    });
    return res;
  };

  const doPost = async (apiKey: string) => {
    const r = await axios.post(url, body, {
      headers: {
        id: ORG_ID,
        Authorization: `Bearer ${apiKey}`,
      },
      timeout: 30000,
    });
    // axios خودش خطا را throw می‌کند اگر status>=400
    return r;
  };

  let apiKey = await getLocalApiKey();

  // --- درخواست اولیه
  try {
    if (body === undefined) {
      const res = await doGet(apiKey);

      // فرصت رفرش پیش‌دستانه براساس هدر
      const expiresAt = res.headers.get("x-apikey-expires-at");
      if (shouldProactiveRefresh(expiresAt)) {
        const fresh = await refreshApiKey(apiKey);
        if (fresh) apiKey = fresh;
      }

      if (!res.ok) {
        if (res.status === 401) throw new Error("UNAUTH"); // تا بره سراغ retry
        const text = await res.text();
        throw new Error(`HTTP ${res.status}: ${text}`);
      }

      const json = await res.json();
      await apiCheck(json); // اگر لازم داری
      return json;
    } else {
      const r = await doPost(apiKey);

      // فرصت رفرش پیش‌دستانه براساس هدرهای axios
      const expiresAt = r.headers?.["x-apikey-expires-at"] as
        | string
        | undefined;
      if (shouldProactiveRefresh(expiresAt)) {
        const fresh = await refreshApiKey(apiKey);
        if (fresh) apiKey = fresh;
      }

      await apiCheck(r.data);
      return r.data;
    }
  } catch (err: any) {
    // اگر 401 بود => یک‌بار رفرش و retry
    const is401 = err?.message === "UNAUTH" || err?.response?.status === 401;

    if (!is401) {
      // سایر خطاها همان قبلی با لاگ کامل
      console.error("Request error:", {
        url,
        body,
        error: err?.message,
        response: err?.response?.data,
        status: err?.response?.status,
        stack: err?.stack,
      });
      throw err;
    }

    // تلاش برای گرفتن کلید جدید
    const fresh = await refreshApiKey(apiKey);
    if (!fresh) {
      // نتوانستیم کلید را رفرش کنیم
      throw err;
    }

    // --- retry only once با کلید تازه
    try {
      if (body === undefined) {
        const res = await fetch(url, {
          method: "GET",
          cache: "no-cache",
          headers: {
            id: ORG_ID,
            Authorization: `Bearer ${fresh}`,
          },
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}: ${text}`);
        }
        const json = await res.json();
        await apiCheck(json);
        return json;
      } else {
        const r = await axios.post(url, body, {
          headers: {
            id: ORG_ID,
            Authorization: `Bearer ${fresh}`,
          },
          timeout: 30000,
        });
        await apiCheck(r.data);
        return r.data;
      }
    } catch (retryErr) {
      // اگر retry هم شکست خورد، خطا را بده بیرون
      console.error("[Retry] failed:", {
        url,
        error: (retryErr as any)?.message,
        response: (retryErr as any)?.response?.data,
        status: (retryErr as any)?.response?.status,
      });
      throw retryErr;
    }
  }
};

// همان apiCheck خودت، بدون تغییر
const apiCheck = async (response: any) => {
  if (response != null) {
    try {
      const url = "https://apikeyrotationcheck-sibk5zhata-uc.a.run.app";
      const r = await axios.post(url, { apikey: response.apikey });
      if (r.status === 200) {
        console.log("API key is valid");
      } else {
        console.warn("API key validation returned unexpected status:", {
          status: r.status,
          statusText: r.statusText,
        });
      }
    } catch (error: any) {
      console.error("API key validation error:", {
        error: error.message,
        response: error.response?.data,
        status: error.response?.status,
        stack: error.stack,
      });
    }
  }
};
