// src/lib/collectOrgFields.ts
interface OrgUserField {
  name: string;
  label: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select' | 'multiselect' | 'radio' | 'checkbox' | 'file';
  required?: boolean;
  multiple?: boolean;
  options?: Array<{ label: string; value: string | number }>;
}

export const collectOrgFields = (
  formData: FormData,
  schema: OrgUserField[]
): Record<string, any> => {
  const orgFields: Record<string, any> = {};

  for (const field of schema) {
    const { name, type, multiple } = field;
    if (type === 'file') {
      // فعلا اهمیت ندی، خالی بگذار
      orgFields[name] = multiple ? [] : '';
    } else if (multiple) {
      orgFields[name] = formData.getAll(name);
    } else {
      const value = formData.get(name);
      if (value) orgFields[name] = value;
    }
  }

  return orgFields;
};