"use client";

import type { OrgUserField } from "@/components/auth/DynamicFieldsRenderer";
import DynamicField from "./DynamicField";

export default function DynamicFieldsRenderer({ fields }: { fields: OrgUserField[] }) {
  if (!fields?.length) return null;
  return (
    <div className="flex flex-col gap-4">
      {fields.map((f) => (
        <DynamicField key={f.name} field={f} />
      ))}
    </div>
  );
}
