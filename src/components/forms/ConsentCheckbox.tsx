import { ExternalLink } from "@/components/ui/ExternalLink";

import { describedBy, errorClass, fieldIds } from "./field-styles";

/** Mandatory consent (LGPD) with a link to the privacy policy. */
export function ConsentCheckbox({
  formId,
  error,
  defaultChecked,
}: {
  formId: string;
  error?: string;
  defaultChecked?: boolean;
}) {
  const { id, errorId } = fieldIds(formId, "consent");
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name="consent"
          type="checkbox"
          required
          defaultChecked={defaultChecked}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(error && errorId)}
          className="mt-1 size-5 shrink-0 accent-[var(--tone-accent)]"
        />
        <label htmlFor={id} className="text-sm text-fg-muted">
          Li e concordo com a {/* New tab: reading the policy must not discard what was typed. */}
          <ExternalLink
            href="/privacidade"
            className="font-semibold text-accent underline underline-offset-2"
          >
            Política de Privacidade
          </ExternalLink>{" "}
          e autorizo o uso dos dados informados para que a 4Health responda a este contato.
          <span aria-hidden="true" className="text-accent">
            {" "}
            *
          </span>
        </label>
      </div>
      {error ? (
        <p id={errorId} className={errorClass}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
