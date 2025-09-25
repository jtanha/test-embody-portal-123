import type { OrgUserField } from "@/components/auth/DynamicFieldsRenderer";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "@/firebase"; // مطمئن شو storage را export کرده‌ای

type OrgFields = Record<string, any>;

async function uploadFileAndGetURL(file: File, pathPrefix: string) {
  const safeName = `${Date.now()}_${file.name.replace(/[^\w.-]+/g, "_")}`;
  const r = ref(storage, `${pathPrefix}/${safeName}`);
  await uploadBytes(r, file);
  const url = await getDownloadURL(r);
  return { name: file.name, url, size: file.size, type: file.type };
}

export async function collectOrgFieldsAndUpload(
  formData: FormData,
  fields: OrgUserField[],
  opts?: { storagePrefix?: string } // مثلا: org-temp/auto
) {
  const prefix = opts?.storagePrefix ?? "org-temp/auto";
  const orgFields: OrgFields = {};

  for (const f of fields) {
    switch (f.type) {
      case "string":
      case "number":
      case "date":
      case "select":
      case "radio": {
        const val = formData.get(f.name);
        orgFields[f.name] = val != null ? String(val) : null;
        break;
      }
      case "boolean": {
        const val = formData.get(f.name);
        orgFields[f.name] = val !== null;
        break;
      }
      case "multiselect": {
        const vals = formData.getAll(f.name).map(String);
        orgFields[f.name] = vals;
        break;
      }
      case "checkbox": {
        const vals = formData.getAll(`${f.name}[]`).map(String);
        orgFields[f.name] = vals;
        break;
      }
      case "file": {
        const maybeMany = formData.getAll(f.name);
        const files = maybeMany.filter((v) => v instanceof File) as File[];
        if (files.length === 0) { orgFields[f.name] = f.multiple ? [] : null; break; }
        const uploaded = [];
        for (const file of files) {
          if (file.size === 0) continue;
          const meta = await uploadFileAndGetURL(file as File, `${prefix}/${f.name}`);
          uploaded.push(meta);
        }
        orgFields[f.name] = f.multiple ? uploaded : uploaded[0] ?? null;
        break;
      }
      default: {
        orgFields[f.name] = formData.get(f.name) ?? null;
      }
    }
  }

  return orgFields;
}
