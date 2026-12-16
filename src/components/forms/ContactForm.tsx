"use client";

import { useActionState } from "react";

import { submitContact } from "@/actions/forms";
import { LIMITS } from "@/lib/forms/limits";
import { type FormState, initialFormState } from "@/lib/forms/state";
import type { ContactField } from "@/lib/validation/forms";

import { ConsentCheckbox } from "./ConsentCheckbox";
import { FormFrame } from "./FormFrame";
import { TextField } from "./TextField";

const FORM_ID = "form-contato";

export function ContactForm({ siteKey }: { siteKey: string }) {
  const [state, action, pending] = useActionState<FormState<ContactField>, FormData>(
    submitContact,
    initialFormState,
  );
  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};

  return (
    <FormFrame
      formId={FORM_ID}
      label="Formulário de contato"
      state={state}
      pending={pending}
      action={action}
      siteKey={siteKey}
      turnstileAction="contato"
      submitLabel="Enviar mensagem"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          formId={FORM_ID}
          name="name"
          label="Nome"
          required
          maxLength={LIMITS.name}
          autoComplete="name"
          error={errors.name}
          defaultValue={values.name}
        />
        <TextField
          formId={FORM_ID}
          name="email"
          label="E-mail"
          type="email"
          required
          maxLength={LIMITS.email}
          autoComplete="email"
          error={errors.email}
          defaultValue={values.email}
        />
      </div>
      <TextField
        formId={FORM_ID}
        name="organization"
        label="Organização"
        maxLength={LIMITS.organization}
        autoComplete="organization"
        error={errors.organization}
        defaultValue={values.organization}
      />
      <TextField
        formId={FORM_ID}
        name="message"
        label="Mensagem"
        required
        rows={6}
        maxLength={LIMITS.message}
        hint="Não inclua dados de saúde, CPF ou outros dados sensíveis."
        error={errors.message}
        defaultValue={values.message}
      />
      <ConsentCheckbox formId={FORM_ID} error={errors.consent} defaultChecked={values.consent === "on"} />
    </FormFrame>
  );
}
