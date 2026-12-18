import { site } from "@/content/site";

/** Shown instead of a form when its server configuration is missing. */
export function FormUnavailable() {
  const { email } = site.contact;
  return (
    <p className="rounded-md border border-line px-4 py-3 text-fg-muted">
      O formulário está temporariamente indisponível. Escreva para{" "}
      <a href={`mailto:${email}`} className="font-semibold text-accent underline underline-offset-2">
        {email}
      </a>{" "}
      ou fale com a equipe pelo WhatsApp.
    </p>
  );
}
