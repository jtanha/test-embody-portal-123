// src/components/dynamic/DynamicFieldsRenderer.tsx
import React from 'react';
import DynamicField from './DynamicField';

interface OrgUserField {
  name: string;
  label: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select' | 'multiselect' | 'radio' | 'checkbox' | 'file';
  required?: boolean;
  multiple?: boolean;
  options?: Array<{ label: string; value: string | number }>;
}

const DynamicFieldsRenderer: React.FC<{ fields: OrgUserField[] }> = ({ fields }) => {
  return (
    <div className="flex flex-col gap-4">
      {fields.map((field) => (
        <DynamicField key={field.name} field={field} />
      ))}
    </div>
  );
};

export default DynamicFieldsRenderer;