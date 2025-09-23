// src/components/dynamic/DynamicField.tsx
import React from 'react';
import Field from '@/components/form/Field';
import SelectField from '@/components/form/SelectField';
import Checkbox from '@/components/form/Checkbox';

interface OrgUserField {
  name: string;
  label: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select' | 'multiselect' | 'radio' | 'checkbox' | 'file';
  required?: boolean;
  multiple?: boolean;
  options?: Array<{ label: string; value: string | number }>;
}

const DynamicField: React.FC<{ field: OrgUserField }> = ({ field }) => {
  const { name, label, type, required, multiple, options } = field;

  switch (type) {
    case 'string':
    case 'number':
    case 'date':
      return (
        <Field
          id={name}
          name={name}
          type={type === 'string' ? 'text' : type}
          title={label}
          placeholder={label}
          required={!!required}
        />
      );
    case 'boolean':
    case 'checkbox':
      return (
        <Checkbox id={name} name={name} required={!!required}>
          {label}
        </Checkbox>
      );
    case 'select':
    case 'multiselect':
      return (
        <SelectField
          id={name}
          name={name}
          title={label}
          placeholder={`Select ${label}`}
          options={options ? options.map(opt => String(opt.value)) : []} // تبدیل به string[]
          required={!!required}
          multiple={type === 'multiselect' || !!multiple}
        />
      );
    case 'radio':
      return (
        <div className="flex flex-col gap-2">
          <label>{label}</label>
          {options?.map((opt) => (
            <label key={opt.value}>
              <input type="radio" name={name} value={opt.value} required={!!required} />
              {opt.label}
            </label>
          ))}
        </div>
      );
    case 'file':
      return (
        <div className="flex flex-col gap-2">
          <label>{label}</label>
          <input
            type="file"
            id={name}
            name={name}
            multiple={!!multiple}
            required={!!required}
            className="border p-2"
          />
        </div>
      );
    default:
      return null;
  }
};

export default DynamicField;