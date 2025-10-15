import React, { useState } from 'react';

interface DynamicFormProps {
  data?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  fields: FormField[];
  isLoading?: boolean;
}

export interface FormField {
  key: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea' | 'checkbox';
  required?: boolean;
  placeholder?: string;
}

export function DynamicForm({ data = {}, onSubmit, onCancel, fields, isLoading }: DynamicFormProps) {
  const [formData, setFormData] = useState<any>(data);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
    // Clear error when user starts typing
    if (errors[key]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[key];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    fields.forEach((field) => {
      if (field.required && !formData[field.key]) {
        newErrors[field.key] = `${field.label} é obrigatório`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.key}>
          <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
            {field.label}
            {field.required && <span className="text-red-500 dark:text-red-400 ml-1">*</span>}
          </label>

          {field.type === 'textarea' ? (
            <textarea
              name={field.key}
              data-testid={`field-${field.key}`}
              value={formData[field.key] || ''}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              rows={4}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-slate-100 ${
                errors[field.key] ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-slate-600'
              }`}
            />
          ) : field.type === 'checkbox' ? (
            <input
              type="checkbox"
              name={field.key}
              data-testid={`field-${field.key}`}
              checked={formData[field.key] || false}
              onChange={(e) => handleChange(field.key, e.target.checked)}
              className="w-4 h-4 text-blue-600 dark:text-blue-400 border-gray-300 dark:border-slate-600 dark:bg-slate-700 rounded focus:ring-blue-500 dark:focus:ring-blue-400"
            />
          ) : (
            <input
              type={field.type}
              name={field.key}
              data-testid={`field-${field.key}`}
              value={formData[field.key] || ''}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-slate-100 ${
                errors[field.key] ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-slate-600'
              }`}
            />
          )}

          {errors[field.key] && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[field.key]}</p>
          )}
        </div>
      ))}

      <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-700">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-slate-300 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md hover:bg-gray-50 dark:hover:bg-slate-600 disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 dark:bg-blue-500 rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 disabled:opacity-50"
        >
          {isLoading ? 'Salvando...' : 'Salvar'}
        </button>
      </div>
    </form>
  );
}
