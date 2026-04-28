import { forwardRef } from "react";

type FormInputProps = {
  label: string;
  name: string;
  hint?: string;
  multiline?: boolean;
  rows?: number;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name"> &
  Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "name">;

const baseField =
  "w-full rounded-md border border-zinc-800 bg-zinc-950 px-4 py-3 text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-400 focus:outline-none focus:ring-0 transition-colors";

export const FormInput = forwardRef<HTMLInputElement | HTMLTextAreaElement, FormInputProps>(
  function FormInput({ label, name, hint, multiline, rows = 5, className, ...rest }, ref) {
    return (
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-zinc-300">{label}</span>
        {multiline ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            name={name}
            rows={rows}
            className={`${baseField} resize-y ${className ?? ""}`}
            {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            name={name}
            className={`${baseField} ${className ?? ""}`}
            {...(rest as React.InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {hint && <span className="mt-2 block text-xs text-zinc-500">{hint}</span>}
      </label>
    );
  }
);
