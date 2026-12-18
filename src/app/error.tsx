"use client";

import { ButtonLink, buttonClasses } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

// Generic message only: never show error.message or stack to visitors.
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-bold sm:text-4xl">Algo deu errado</h1>
      <p className="mx-auto mt-4 max-w-md text-fg-muted">
        Não foi possível carregar esta página agora. Tente novamente em instantes.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className={buttonClasses("primary")}>
          Tentar novamente
        </button>
        <ButtonLink href="/" variant="outline">
          Voltar para o início
        </ButtonLink>
      </div>
    </Container>
  );
}
