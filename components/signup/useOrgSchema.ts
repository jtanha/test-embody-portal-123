"use client";

import { useEffect, useState } from "react";
import type { OrgUserField } from "@/components/auth/DynamicFieldsRenderer";
import { fetchOrgUserSchemaFromAPI } from "@/components/signup/fetchOrgUserSchema";
// در صورت نیاز می‌تونی fallback به Firestore بذاری. فعلاً طبق خواسته فقط API.

export function useOrgSchema() {
  const [fields, setFields] = useState<OrgUserField[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const f = await fetchOrgUserSchemaFromAPI();
        if (active) setFields(f);
      } catch (e) {
        console.error("Org schema fetch failed", e);
        if (active) setFields([]);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return { fields, loading };
}
