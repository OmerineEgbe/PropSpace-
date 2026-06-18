import { InputHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function InputField({ label, error, id, className = '', ...props }: InputFieldProps) {
  const fieldId = id || props.name || label.toLowerCase().replace(/\s+/g, '-');
  return (
    <label htmlFor={fieldId} className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      <input
        id={fieldId}
        className={`w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-blue-100 ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${fieldId}-error`} className="mt-1 block text-sm text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}
