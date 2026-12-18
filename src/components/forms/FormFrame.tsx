"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { buttonClasses } from "@/components/ui/ButtonLink";
import type { FormState } from "@/lib/forms/state";

import { Honeypot } from "./Honeypot";
import { Turnstile } from "./Turnstile";

/**
 * Common shell of the public forms: status message, honeypot, Turnstile and
 * submit button. After each submission it moves focus to the first invalid
 * field or to the status message, so screen-reader users hear the result.
 */
export function FormFrame({
  formId,
  label,
  state,
  pending,
  action,
  siteKey,
  turnstileAction,
  submitLabel,
  children,
}: {
  formId: string;
  label: string;
  state: FormState;
  pending: boolean;
  action: (formData: FormData) => void;
  siteKey: string;
  turnstileAction: string;
  submitLabel: string;
  children: ReactNode;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "idle") return;
    const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    (firstInvalid ?? statusRef.current)?.focus();
  }, [state]);

  const success = state.status === "success";

  return (
    <form
      ref={formRef}
      id={formId}
      action={action}
      aria-label={label}
      className="relative space-y-6"
      aria-busy={pending || undefined}
    >
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className={
          state.message
            ? `rounded-md border px-4 py-3 ${success ? "border-gold text-fg" : "border-danger text-danger"}`
            : "sr-only"
        }
      >
        {state.message}
      </div>

      <p className="text-sm text-fg-muted">
        Campos marcados com <span className="font-semibold text-accent">*</span> são obrigatórios.
      </p>

      {children}

      <Honeypot formId={formId} />
      <Turnstile siteKey={siteKey} action={turnstileAction} resetKey={state} />

      <button type="submit" disabled={pending} className={buttonClasses("primary", "disabled:opacity-60")}>
        {pending ? "Enviando…" : submitLabel}
      </button>
    </form>
  );
}
