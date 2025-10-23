// utils/customFetch.ts
import axios from "axios";
import APIKeyModel from "../models/APIKey";

const resolvedOrgId =
  process.env.NEXT_PUBLIC_ORGANIZATION_ID ??
  process.env.ORGANIZATION_ID;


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
// DISABLED: این قابلیت غیرفعال شد چون سرور فعلاً سیستم rotation نداره
// function shouldProactiveRefresh(_expiresAtHeader?: string | null): boolean {
//   return false; // همیشه false برمی‌گردونه تا refresh خودکار نشه
// }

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

      // چک کردن خطای 401 یا 403
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          throw new Error("UNAUTH");
        }
        const text = await res.text();
        throw new Error(`HTTP ${res.status}: ${text}`);
      }

      const json = await res.json();
      return json;
    } else {
      const r = await doPost(apiKey);
      return r.data;
    }
  } catch (err: any) {
    // فقط در صورت 401 یا 403 رفرش کن
    const is401or403 =
      err?.message === "UNAUTH" ||
      err?.response?.status === 401 ||
      err?.response?.status === 403;

    if (!is401or403) {
      // سایر خطاها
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

    console.log("[customFetch] Got 401/403, attempting to refresh API key...");

    // تلاش برای گرفتن کلید جدید
    const fresh = await refreshApiKey(apiKey);
    if (!fresh) {
      console.error("[customFetch] Failed to refresh API key");
      throw err;
    }

    console.log("[customFetch] API key refreshed successfully, retrying request...");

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
        return json;
      } else {
        const r = await axios.post(url, body, {
          headers: {
            id: ORG_ID,
            Authorization: `Bearer ${fresh}`,
          },
          timeout: 30000,
        });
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

// apiCheck غیرفعال شد - این تابع داشت به یک سرور خارجی API key می‌فرستاد
// و بدون اجازه API key جدید دریافت می‌کرد و توی دیتابیس ذخیره می‌کرد
// const apiCheck = async (_response: any) => {
//   // DISABLED: این قابلیت کامل غیرفعال شد
//   return;
// };
