export type OrgFieldType =
  | "string"
  | "number"
  | "date"
  | "boolean"
  | "select"
  | "multiselect"
  | "radio"
  | "checkbox"
  | "file";

export interface OrgUserField {
  name: string;
  label: string;
  type: OrgFieldType;
  required?: boolean;
  multiple?: boolean; // برای multiselect یا file[]
  options?: Array<{ label: string; value: string | number }>;
}

export interface OrgUserSchema {
  fields: OrgUserField[];
}
