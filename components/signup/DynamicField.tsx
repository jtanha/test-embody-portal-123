"use client";

import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import SelectField from "@/components/form/SelectField";
import type { OrgUserField } from "@/components/auth/DynamicFieldsRenderer";

export default function DynamicField({ field }: { field: OrgUserField }) {
  switch (field.type) {
    case "string":
      return <Field id={field.name} name={field.name} type="text" title={field.label} placeholder={field.label} required={field.required} />;

    case "number":
      return <Field id={field.name} name={field.name} type="number" title={field.label} placeholder={field.label} required={field.required} />;

    case "date":
      return <Field id={field.name} name={field.name} type="date" title={field.label} required={field.required} />;

    case "boolean":
      return (
        <div className="py-1">
          <Checkbox id={field.name} name={field.name}>
            {field.label}
          </Checkbox>
        </div>
      );

    case "select":
      return (
        <SelectField
          id={field.name}
          name={field.name}
          title={field.label}
          required={field.required}
          placeholder={field.label}
          options={(field.options as any) || []}
        />
      );

    case "multiselect":
      return (
        <SelectField
          id={field.name}
          name={field.name}
          title={field.label}
          required={field.required}
          placeholder={field.label}
          options={(field.options as any) || []}
          multiple
        />
      );

    case "radio":
      return (
        <div className="space-y-2">
          <label className="font-medium">{field.label}</label>
          <div className="flex flex-wrap gap-4">
            {field.options?.map((opt) => (
              <label key={`${field.name}-${opt.value}`} className="flex items-center gap-2">
                <input type="radio" name={field.name} value={String(opt.value)} required={field.required} />
                {opt.label}
              </label>
            ))}
          </div>
        </div>
      );

    case "checkbox":
      return (
        <div className="space-y-2">
          <label className="font-medium">{field.label}</label>
          <div className="flex flex-wrap gap-4">
            {field.options?.map((opt) => (
              <label key={`${field.name}-${opt.value}`} className="flex items-center gap-2">
                <input type="checkbox" name={`${field.name}[]`} value={String(opt.value)} />
                {opt.label}
              </label>
            ))}
          </div>
        </div>
      );

    case "file":
      return (
        <div className="space-y-2">
          <label className="font-medium">{field.label}</label>
          <input id={field.name} name={field.name} type="file" {...(field.multiple ? { multiple: true } : {})} />
        </div>
      );

    default:
      return null;
  }
}
