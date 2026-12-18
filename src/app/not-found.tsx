import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold tracking-widest text-accent uppercase">Erro 404</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Página não encontrada</h1>
      <p className="mx-auto mt-4 max-w-md text-fg-muted">
        O endereço pode ter mudado ou a página ainda não está disponível.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Voltar para o início</ButtonLink>
      </div>
    </Container>
  );
}
