"use client";

import { useActionState } from "react";

import { submitPartner } from "@/actions/forms";
import { partnerProfiles } from "@/content/partners";
import { LIMITS } from "@/lib/forms/limits";
import { type FormState, initialFormState } from "@/lib/forms/state";
import type { PartnerField } from "@/lib/validation/forms";

import { ConsentCheckbox } from "./ConsentCheckbox";
import { FormFrame } from "./FormFrame";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";

const FORM_ID = "form-parceria";
const OPTIONS = partnerProfiles.map((profile) => ({ value: profile.id, label: profile.option }));

export function PartnerForm({ siteKey }: { siteKey: string }) {
  const [state, action, pending] = useActionState<FormState<PartnerField>, FormData>(
    submitPartner,
    initialFormState,
  );
  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};

  return (
    <FormFrame
      formId={FORM_ID}
      label="Formulário de parceria"
      state={state}
      pending={pending}
      action={action}
      siteKey={siteKey}
      turnstileAction="parceria"
      submitLabel="Enviar interesse"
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
        <TextField
          formId={FORM_ID}
          name="organization"
          label="Organização"
          required
          maxLength={LIMITS.organization}
          autoComplete="organization"
          error={errors.organization}
          defaultValue={values.organization}
        />
        <TextField
          formId={FORM_ID}
          name="role"
          label="Cargo"
          maxLength={LIMITS.role}
          autoComplete="organization-title"
          error={errors.role}
          defaultValue={values.role}
        />
      </div>
      <SelectField
        formId={FORM_ID}
        name="partnershipType"
        label="Tipo de parceria"
        options={OPTIONS}
        required
        error={errors.partnershipType}
        defaultValue={values.partnershipType}
      />
      <TextField
        formId={FORM_ID}
        name="message"
        label="Conte um pouco sobre o seu interesse"
        rows={5}
        maxLength={LIMITS.message}
        hint="Não inclua dados de saúde, CPF ou outros dados sensíveis."
        error={errors.message}
        defaultValue={values.message}
      />
      <ConsentCheckbox formId={FORM_ID} error={errors.consent} defaultChecked={values.consent === "on"} />
    </FormFrame>
  );
}
