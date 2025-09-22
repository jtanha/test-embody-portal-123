import { customFetch } from "@/app/providers/customFetch";
import type { OrgUserField } from "./types/OrgUserSchema";

export async function fetchOrgUserSchemaFromAPI(): Promise<OrgUserField[]> {
  const res = await customFetch("/org/user-schema"); // بدون body و بدون id
  // انتظار: { message, apikey, oid, userSchema: { fields: [...] } }
  return res?.userSchema?.fields ?? [];
}
