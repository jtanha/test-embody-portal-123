// src/components/dynamic/DynamicField.tsx
"use client";
import React from "react";
import type { OrgUserField } from "./DynamicFieldsRenderer";

const DynamicField: React.FC<{
  field: OrgUserField;
  value?: any;
  onChange?: (name: string, value: any) => void;
  controlled?: boolean;
}> = ({ field, value, onChange, controlled }) => {
  const { name, label, type, required, multiple, options } = field;

  const commonLabel = <label className="text-sm/6" htmlFor={name}>{label}</label>;
  const box = "flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full";

  // helper for numbers
  const toNumber = (v: string) => (v === "" ? "" : Number(v));

  switch (type) {
    case "string":
    case "number":
    case "date": {
      const inputType = type === "string" ? "text" : type;
      return (
        <div className="flex flex-col gap-1.5">
          {commonLabel}
          <div className={box}>
            <input
              id={name}
              name={name}
              required={!!required}
              className="h-12 grow text-base/6 focus:outline-none"
              type={inputType}
              {...(controlled
                ? {
                    value: value ?? "",
                    onChange: (e) =>
                      onChange?.(name, type === "number" ? toNumber(e.target.value) : e.target.value),
                  }
                : {})}
            />
          </div>
        </div>
      );
    }

    case "boolean":
    case "checkbox": {
      return (
        <label className="flex items-center gap-2">
          <input
            id={name}
            name={name}
            type="checkbox"
            required={!!required}
            {...(controlled
              ? { checked: !!value, onChange: (e) => onChange?.(name, e.target.checked) }
              : {})}
          />
          <span>{label}</span>
        </label>
      );
    }

    case "select":
    case "multiselect": {
      const isMultiple = type === "multiselect" || !!multiple;
      const opts = options?.map((o) => ({ label: o.label, value: String(o.value) })) ?? [];
      const controlledProps = controlled
        ? isMultiple
          ? {
              value: Array.isArray(value) ? value.map(String) : value ? [String(value)] : [],
              onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
                onChange?.(name, Array.from(e.target.selectedOptions).map((o) => o.value)),
            }
          : {
              value: value ?? "",
              onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange?.(name, e.target.value),
            }
        : {};

      return (
        <div className="flex flex-col gap-1.5">
          {commonLabel}
          <div className={box}>
            <select
              id={name}
              name={name}
              required={!!required}
              multiple={isMultiple}
              className="h-12 grow text-base/6 focus:outline-none"
              {...controlledProps}
            >
              {!isMultiple && <option value="">{`-- select ${label} --`}</option>}
              {opts.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      );
    }

    case "radio": {
      return (
        <div className="flex flex-col gap-2">
          {commonLabel}
          <div className="flex flex-wrap gap-4">
            {options?.map((opt) => {
              const val = String(opt.value);
              return (
                <label key={val} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={name}
                    value={val}
                    required={!!required}
                    {...(controlled ? { checked: String(value ?? "") === val, onChange: () => onChange?.(name, val) } : {})}
                  />
                  {opt.label}
                </label>
              );
            })}
          </div>
        </div>
      );
    }

    case "file": {
      // این را مستقیم توی Firestore نریز! بعداً آپلود کن و URL ذخیره کن.
      return (
        <div className="flex flex-col gap-1.5">
          {commonLabel}
          <input
            type="file"
            id={name}
            name={name}
            multiple={!!multiple}
            required={!!required}
            className="border p-2"
            onChange={(e) => controlled && onChange?.(name, e.target.files)}
          />
        </div>
      );
    }

    default:
      return null;
  }
};

export default DynamicField;
