import { customFetch } from "@/components/providers/customFetch";
import type { OrgUserField } from "@/components/auth/DynamicFieldsRenderer";

export async function fetchOrgUserSchemaFromAPI(): Promise<OrgUserField[]> {
  const res = await customFetch("/org/user-schema"); // بدون body و بدون id
  // انتظار: { message, apikey, oid, userSchema: { fields: [...] } }
  return res?.userSchema?.fields ?? [];
}
