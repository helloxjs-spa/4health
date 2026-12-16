import { controlClass, describedBy, errorClass, fieldIds, labelClass } from "./field-styles";

type Props = {
  formId: string;
  name: string;
  label: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  required?: boolean;
  error?: string;
  defaultValue?: string;
};

export function SelectField({ formId, name, label, options, required = false, error, defaultValue }: Props) {
  const { id, errorId } = fieldIds(formId, name);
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
      <select
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(error && errorId)}
        className={controlClass(Boolean(error))}
      >
        <option value="" disabled>
          Selecione
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p id={errorId} className={errorClass}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
