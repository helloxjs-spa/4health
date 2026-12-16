import { controlClass, describedBy, errorClass, fieldIds, hintClass, labelClass } from "./field-styles";

type Props = {
  formId: string;
  name: string;
  label: string;
  required?: boolean;
  maxLength: number;
  type?: "text" | "email";
  autoComplete?: string;
  /** Renders a textarea with this many rows. */
  rows?: number;
  hint?: string;
  error?: string;
  defaultValue?: string;
};

/** Labeled text input or textarea with hint and error wired for screen readers. */
export function TextField({
  formId,
  name,
  label,
  required = false,
  maxLength,
  type = "text",
  autoComplete,
  rows,
  hint,
  error,
  defaultValue,
}: Props) {
  const { id, errorId, hintId } = fieldIds(formId, name);
  const common = {
    id,
    name,
    required,
    maxLength,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy(hint && hintId, error && errorId),
    className: controlClass(Boolean(error)),
  };

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? (
          <span aria-hidden="true" className="text-brand-yellow">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {hint ? (
        <p id={hintId} className={hintClass}>
          {hint}
        </p>
      ) : null}
      {rows ? (
        <textarea {...common} rows={rows} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} />
      )}
      {error ? (
        <p id={errorId} className={errorClass}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
