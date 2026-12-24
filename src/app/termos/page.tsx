import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { DraftNotice, Prose } from "@/components/ui/Prose";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Condições de uso do site da 4Health.",
  // Draft under legal review: keep out of search engines until approved.
  robots: { index: false, follow: true },
};

export default function TermosPage() {
  const email = site.contact.email;
  return (
    <>
      <PageHeader eyebrow="Condições de uso" title="Termos de Uso" tone="plain" />
      <Container className="py-12">
        <DraftNotice>
          Minuta preparada para revisão jurídica. Não publicar antes da aprovação: confirmar foro e data de
          vigência.
        </DraftNotice>

        <div className="mt-10">
          <Prose>
            <p>
              Estes Termos regulam o uso do site da 4Health. Ao navegar por ele, você declara estar de acordo
              com as condições abaixo.
            </p>

            <h2>1. Sobre o site</h2>
            <p>
              O site é institucional e informativo. Apresenta a 4Health, uma empresa do Grupo EDASI, suas
              iniciativas, encontros e canais de contato. O site é mantido pela EDASI Treinamentos e Serviços
              em Saúde e Segurança Ltda.
            </p>

            <h2>2. Uso adequado</h2>
            <p>Ao utilizar o site, você se compromete a não:</p>
            <ul>
              <li>enviar informações falsas ou de terceiros sem autorização;</li>
              <li>
                tentar acessar áreas restritas, testar vulnerabilidades sem autorização ou prejudicar o site;
              </li>
              <li>usar robôs ou meios automatizados para enviar mensagens ou coletar conteúdo;</li>
              <li>utilizar o site para fins ilícitos.</li>
            </ul>

            <h2>3. Conteúdo informativo</h2>
            <p>
              Os conteúdos publicados têm caráter informativo e educacional. Eles não substituem a análise
              técnica, jurídica ou profissional adequada a cada caso.
            </p>

            <h2>4. Propriedade intelectual</h2>
            <p>
              As marcas 4Health e Grupo EDASI, os logotipos, textos, imagens e demais conteúdos do site são
              protegidos pela legislação de propriedade intelectual. A reprodução depende de autorização
              prévia, exceto o compartilhamento de links para as páginas.
            </p>

            <h2>5. Eventos e serviços de terceiros</h2>
            <p>
              Inscrições em eventos podem ser feitas em plataformas de terceiros e seguem os termos e as
              políticas dessas plataformas. Links externos, como WhatsApp e o site do Grupo EDASI, levam a
              serviços que não são controlados pela 4Health.
            </p>

            <h2>6. Disponibilidade</h2>
            <p>
              Buscamos manter o site disponível e atualizado, mas ele pode passar por interrupções,
              manutenções ou alterações de conteúdo sem aviso prévio.
            </p>

            <h2>7. Privacidade</h2>
            <p>
              O tratamento de dados pessoais segue a nossa{" "}
              <Link href="/privacidade">Política de Privacidade</Link>.
            </p>

            <h2>8. Alterações destes Termos</h2>
            <p>Estes Termos podem ser atualizados. A versão vigente estará sempre nesta página.</p>

            <h2>9. Legislação e foro</h2>
            <p>
              Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca de [A VALIDAR —
              comarca] para resolver eventuais controvérsias, ressalvados os direitos do consumidor.
            </p>

            <h2>10. Contato</h2>
            <p>
              Dúvidas sobre estes Termos: <a href={`mailto:${email}`}>{email}</a>.
            </p>
            <p>
              <strong>Última atualização:</strong> [A VALIDAR — data de publicação].
            </p>
          </Prose>
        </div>
      </Container>
    </>
  );
}
