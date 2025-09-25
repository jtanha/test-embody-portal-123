// src/components/dynamic/DynamicFieldsRenderer.tsx
"use client";
import React from "react";
import DynamicField from "./DynamicField";

export interface OrgUserField {
  name: string;
  label: string;
  type:
    | "string"
    | "number"
    | "date"
    | "boolean"
    | "select"
    | "multiselect"
    | "radio"
    | "checkbox"
    | "file";
  required?: boolean;
  multiple?: boolean;
  options?: Array<{ label: string; value: string | number }>;
}

type Values = Record<string, any>;

const DynamicFieldsRenderer: React.FC<{
  fields: OrgUserField[];
  /** حالت کنترل‌شده (اختیاری) */
  values?: Values;
  onChange?: (name: string, value: any) => void;
}> = ({ fields, values, onChange }) => {
  return (
    <div className="flex flex-col gap-4">
      {fields.map((field) => (
        <DynamicField
          key={field.name}
          field={field}
          value={values ? values[field.name] : undefined}
          onChange={onChange}
          controlled={!!values}
        />
      ))}
    </div>
  );
};

export default DynamicFieldsRenderer;
