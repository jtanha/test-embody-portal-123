// src/hooks/useOrgSchema.ts
import { useState, useEffect } from 'react';
import { customFetch } from '@/components/providers/customFetch';

interface OrgUserField {
  name: string;
  label: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'select' | 'multiselect' | 'radio' | 'checkbox' | 'file';
  required?: boolean;
  multiple?: boolean;
  options?: Array<{ label: string; value: string | number }>;
}

interface OrgUserSchema {
  fields: OrgUserField[];
}

export const useOrgSchema = () => {
  const [fields, setFields] = useState<OrgUserField[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSchema = async () => {
      try {
        const response = await customFetch('/org/user-schema'); // روت بک‌اند
        if (response.userSchema && Array.isArray(response.userSchema.fields)) {
          setFields(response.userSchema.fields);
        } else {
          setFields([]);
        }
      } catch (err) {
        setError((err as Error).message || 'Failed to load organization schema');
      } finally {
        setLoading(false);
      }
    };
    fetchSchema();
  }, []);

  return { fields, loading, error };
};