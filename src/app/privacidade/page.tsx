import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { DraftNotice, Prose } from "@/components/ui/Prose";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a 4Health trata dados pessoais, em conformidade com a LGPD.",
  // Draft under legal review: keep out of search engines until approved.
  robots: { index: false, follow: true },
};

const CONTROLLER = "EDASI Treinamentos e Serviços em Saúde e Segurança Ltda.";
const CNPJ = "46.435.107/0001-63";

export default function PrivacidadePage() {
  const email = site.contact.email;
  return (
    <>
      <PageHeader eyebrow="LGPD" title="Política de Privacidade" tone="plain" />
      <Container className="py-12">
        <DraftNotice>
          Minuta preparada para revisão jurídica. Não publicar antes da aprovação: confirmar bases legais,
          prazos de retenção, foro e data de vigência.
        </DraftNotice>

        <div className="mt-10">
          <Prose>
            <p>
              Esta Política explica como tratamos dados pessoais no site da 4Health, de acordo com a Lei Geral
              de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).
            </p>

            <h2>1. Quem é o controlador</h2>
            <p>
              A 4Health, uma empresa do Grupo EDASI, é uma marca da <strong>{CONTROLLER}</strong>, inscrita no
              CNPJ sob o nº <strong>{CNPJ}</strong>, que é a controladora dos dados pessoais tratados neste
              site.
            </p>
            <p>
              Canal de atendimento ao titular de dados: <a href={`mailto:${email}`}>{email}</a>.
            </p>

            <h2>2. Quais dados tratamos</h2>
            <ul>
              <li>
                <strong>Dados que você nos envia</strong> por e-mail, WhatsApp ou pelos formulários do site,
                como nome, e-mail, organização, cargo e o conteúdo da mensagem.
              </li>
              <li>
                <strong>Dados técnicos de navegação</strong>, como endereço IP, data e hora de acesso,
                navegador e páginas solicitadas, registrados pelo provedor de hospedagem e segurança para
                manter o site funcionando e protegido.
              </li>
              <li>
                <strong>Sinais técnicos de verificação anti-robô</strong> coletados nos formulários para
                impedir envios automatizados.
              </li>
            </ul>
            <p>
              Não solicitamos dados de saúde, CPF ou outros dados pessoais sensíveis. Pedimos que você não os
              inclua nas mensagens.
            </p>

            <h2>3. Para que usamos os dados e com qual base legal</h2>
            <ul>
              <li>
                Responder contatos, pedidos de informação e propostas de parceria, incluindo o envio do mídia
                kit quando solicitado — a pedido do titular e com base em nosso legítimo interesse (art. 7º, V
                e IX, da LGPD).
              </li>
              <li>
                Garantir a segurança do site, prevenir fraudes e abusos e cumprir obrigações legais (art. 7º,
                II e IX, da LGPD).
              </li>
            </ul>
            <p>Não vendemos dados pessoais e não os utilizamos para publicidade de terceiros.</p>

            <h2>4. Com quem compartilhamos</h2>
            <ul>
              <li>
                <strong>Cloudflare</strong> — hospedagem, entrega e segurança do site, incluindo a verificação
                anti-robô dos formulários.
              </li>
              <li>
                <strong>Resend</strong> — envio, para a nossa equipe, das mensagens preenchidas nos
                formulários.
              </li>
              <li>Autoridades públicas, quando houver obrigação legal ou ordem judicial.</li>
            </ul>
            <p>
              Ao falar conosco pelo WhatsApp, a conversa também é tratada pelo WhatsApp (Meta), conforme a
              política de privacidade desse serviço.
            </p>

            <h2>5. Transferência internacional</h2>
            <p>
              Alguns desses fornecedores podem processar dados fora do Brasil, inclusive nos Estados Unidos.
              Nesses casos, adotamos as salvaguardas previstas no art. 33 da LGPD.
            </p>

            <h2>6. Por quanto tempo guardamos</h2>
            <p>
              Mensagens e dados de contato são mantidos pelo tempo necessário para o atendimento e o
              relacionamento com você, ou pelo prazo exigido por lei. Os formulários do site não gravam dados
              em banco de dados: as mensagens são encaminhadas por e-mail à nossa equipe. Registros técnicos
              de navegação seguem os prazos do provedor de hospedagem.
            </p>

            <h2>7. Cookies</h2>
            <p>
              Este site não utiliza cookies de análise de audiência nem de publicidade. Podem ser usados
              apenas cookies estritamente necessários ao funcionamento e à segurança do site. Se passarmos a
              utilizar outras ferramentas, elas só serão ativadas depois do seu consentimento, e esta Política
              será atualizada.
            </p>

            <h2>8. Seus direitos</h2>
            <p>Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento:</p>
            <ul>
              <li>confirmação da existência de tratamento e acesso aos seus dados;</li>
              <li>correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;</li>
              <li>portabilidade dos dados;</li>
              <li>informação sobre com quem compartilhamos seus dados;</li>
              <li>revogação do consentimento, quando o tratamento se basear nele;</li>
              <li>oposição a tratamento realizado em desacordo com a LGPD.</li>
            </ul>
            <p>
              Para exercer seus direitos, escreva para <a href={`mailto:${email}`}>{email}</a>. Você também
              pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).
            </p>

            <h2>9. Segurança</h2>
            <p>
              Adotamos medidas técnicas e administrativas para proteger os dados, como conexão criptografada
              (HTTPS), controles de acesso, proteção contra envios automatizados e coleta do mínimo de dados
              necessário.
            </p>

            <h2>10. Links para outros sites</h2>
            <p>
              Este site contém links para serviços de terceiros, como WhatsApp, o site do Grupo EDASI e
              plataformas de inscrição em eventos. Cada um deles tem a sua própria política de privacidade.
            </p>

            <h2>11. Alterações</h2>
            <p>
              Esta Política pode ser atualizada. A versão vigente estará sempre nesta página. Consulte também
              os <Link href="/termos">Termos de Uso</Link>.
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
