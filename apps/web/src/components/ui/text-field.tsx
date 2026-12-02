import type { InputHTMLAttributes } from "react";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};

export function TextField({ id, label, hint, error, ...props }: TextFieldProps) {
  const description = [hint ? id + "-hint" : "", error ? id + "-error" : "", props["aria-describedby"]].filter(Boolean).join(" ");
  return (
    <div className="field">
      <label htmlFor={id}>{label}{props.required && <span aria-hidden="true"> *</span>}</label>
      <input {...props} id={id} aria-invalid={error ? true : props["aria-invalid"]} aria-describedby={description || undefined} />
      {hint && <span id={id + "-hint"} className="field-hint">{hint}</span>}
      {error && <span id={id + "-error"} className="field-error">{error}</span>}
    </div>
  );
}
