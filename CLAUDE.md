# 4Health — site institucional

Site institucional da 4Health, uma empresa do Grupo EDASI. Substitui o WordPress em https://4healthedasi.com.
Posicionamento: hub de conhecimento, colaboração, networking e inovação em tecnologia e cibersegurança para a saúde.

@AGENTS.md

## Stack

- **Next.js 16 (App Router)**, React 19, **TypeScript strict** (TS 6.0: typescript-eslint ainda não suporta TS 7).
- **Tailwind CSS v4** (tokens da marca em `src/app/globals.css`).
- **Cloudflare Workers, plano Free**, via **OpenNext** (`@opennextjs/cloudflare`). Config em `wrangler.jsonc` e `open-next.config.ts`.
- **zod** para variáveis de ambiente e formulários.
- Testes: **Vitest** (unit), **Playwright + axe** (e2e, cabeçalhos, acessibilidade).
- Conteúdo **no repositório** (arquivos tipados/MDX em `src/content/`). Não há CMS.
- Node 22 (`.nvmrc`), npm com lockfile e versões exatas (`.npmrc` → `save-exact`).

## Comandos

| Comando                           | O que faz                                                                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run dev`                     | Servidor de desenvolvimento (localhost:3000)                                                                                         |
| `npm run build`                   | Build Next.js                                                                                                                        |
| `npm run check`                   | lint + typecheck + format:check + testes unitários (rode antes de concluir qualquer tarefa)                                          |
| `npm run lint` / `lint:fix`       | ESLint (zero warnings)                                                                                                               |
| `npm run typecheck`               | `next typegen` + `tsc --noEmit`                                                                                                      |
| `npm run format` / `format:check` | Prettier                                                                                                                             |
| `npm run test` / `test:watch`     | Vitest                                                                                                                               |
| `npm run test:e2e`                | Playwright contra `next start` (exige `npm run build` antes). Com `E2E_BASE_URL=http://localhost:8787` testa o preview da Cloudflare |
| `npm run cf:build`                | Build do Worker (OpenNext)                                                                                                           |
| `npm run preview`                 | Build + preview local no runtime da Cloudflare (workerd)                                                                             |
| `npm run deploy`                  | `check:publish` + build + deploy na Cloudflare (exige `wrangler login`)                                                              |
| `npm run check:publish`           | Falha se ainda houver `[A VALIDAR]` ou `<DraftNotice>` em `src/app`/`src/content` (bloqueia o deploy)                                |
| `npm run cf-typegen`              | Regenera `cloudflare-env.d.ts` após mudar `wrangler.jsonc`                                                                           |

Windows: rode o Vitest com o caminho do projeto com a unidade `c:` minúscula (terminal do VS Code/PowerShell). Pelo Git Bash (`/c/...` → `C:`) o Vitest carrega duas vezes e **todos** os testes falham com `Cannot read properties of undefined (reading 'config')`.

## Estrutura

```
src/
  app/          rotas (App Router); páginas em pt-BR com slugs em português
  components/   layout/, sections/, ui/, forms/, consent/
  content/      conteúdo do site (eventos, equipe, pilares, patrocinadores, artigos)
  lib/          env.ts, security/, validation/, seo/, mail.ts
  actions/      Server Actions dos formulários
  proxy.ts      gera o nonce da CSP por requisição (Next 16: "proxy" substitui "middleware")
tests/e2e/      Playwright
public/_headers cabeçalhos dos assets estáticos servidos direto pela Cloudflare
```

Mapa de páginas: `/` Início · `/quem-somos` · `/iniciativas` · `/agenda` (+ `/agenda/[slug]`) · `/conhecimento` (+ `[slug]`) · `/seja-parceiro` · `/contato` · `/privacidade` · `/termos`.

- `/conhecimento` ainda **não existe** e está com `hidden: true` em `fullNav` (`src/content/site.ts`). Ao criar a página: remover o flag, adicionar a rota em `tests/e2e/routes.ts` e ajustar os testes de menu.
- `/agenda` lista os eventos de `src/content/events.ts` (próximos × realizados, calculado por requisição no fuso de São Paulo). Sem link de inscrição → "Inscrições em breve"; sem patrocinadores → seção oculta. `/agenda/[slug]` só quando houver programação validada.
- Toda rota nova entra em `tests/e2e/routes.ts` (a11y, CSP, status 200 e links internos rodam sobre essa lista).
- Textos institucionais vêm do briefing e dos prints da equipe e ficam em `src/content/` (`about.ts`, `pillars.ts`, `team.ts`). Não reescrever sem aprovação.
- Minutas (Privacidade, Termos) usam `<DraftNotice>` + `robots: noindex` até a revisão jurídica.

## Regras de conteúdo (do briefing, obrigatórias)

- **Não inventar** clientes, parceiros, números, certificações, datas, depoimentos ou serviços. Texto não validado leva a marca `[A VALIDAR]` e não pode ir para produção.
- **Sem linguagem de consultoria** ("consultoria", "soluções", "projetos sob medida", "fale sobre seu desafio"). A 4Health não é consultoria, revendedora nem só organizadora de eventos.
- **Nada do Alma Cyber Security Summit** (números de público, estados, logos de apoio) é atribuído à 4Health. Logos permitidos: patrocinadores do evento do Hospital Amaral Carvalho (HAC), rotulados como tal.
- **Preços de patrocínio nunca vão para o site.** O interessado usa o formulário "Seja um parceiro" e a equipe envia o mídia kit manualmente (sem resposta automática por e-mail).
- Rodapé: "Uma empresa do Grupo EDASI" + assinatura "Conectando pessoas, conhecimento e inovação para transformar a saúde." **Não** mostrar razão social/CNPJ no rodapé; eles aparecem só na Política de Privacidade (controladora: EDASI Treinamentos e Serviços em Saúde e Segurança Ltda).
- Página só em pt-BR. Sem newsletter. Sem analytics por enquanto.
- Inscrições em eventos: link externo para a Lets Eventos (não embutir formulário/iframe).
- WhatsApp: `https://wa.me/5511954203449?text=` + "Gostaria de mais informações sobre o evento e sobre a 4Health" (URL-encoded).
- Dados estruturados: `Organization` (com `parentOrganization` Grupo EDASI), `Event` por evento, `WebSite` e `BreadcrumbList`. **Nunca** `MedicalOrganization`.
- Fotos de pessoas reais (equipe, eventos) só com autorização de uso de imagem confirmada.
- **Fotos do 1º Encontro do HAC**: `Eventos-e-comunidade.jpeg` e `4interacao-entre-participantes.jpeg` são registros reais do 1º Encontro de Cibersegurança do HAC, com autorização de imagem (confirmado pelo usuário em 2026-12-24). Entram recortadas, sem as marcas (cadeiras/púlpito "Embracon", logos no telão, camisetas), em `src/assets/events/`, cadastradas em `src/content/gallery.ts` e exibidas por `EventGallery` ("Como foi o 1º encontro") na home (o usuário pediu para tirá-la de `/agenda` em 2026-12-24). Sem data: a data da 1ª edição ainda não está validada em `events.ts`.
- **Fotos ilustrativas** (geradas por IA ou de banco) são permitidas (decisão do usuário em 2026-12-18), desde que não sejam apresentadas como registro de evento da 4Health e não mostrem marcas de terceiros. As do site antigo estão em `_insumos/site-antigo/fotos/` (a home **não** usa mais foto na hero: o usuário rejeitou a "foto falsa" em 2026-12-24). Cuidado: `Eventos-e-comunidade.jpeg` mostra marcas (Embracon, Azure, OpenAI), `4interacao-entre-participantes.jpeg` tem logos em camisetas e `1Abertura.jpeg` traz um "4Health" redesenhado na parede e no jaleco (não é o logo oficial).
- **Patrocinadores**: esteira de logos (`SponsorsMarquee` → `SponsorShowcase`, client) na home e em `/agenda`, rotulada "Patrocinadores do <evento>". Logos oficiais em `src/assets/sponsors/`, cadastrados em `sponsors` de `src/content/events.ts` com `colors` (cores oficiais da marca, hex) e `about` (texto curto **enviado/aprovado** pelo patrocinador ou pela equipe — nunca redigir); lista vazia = seção oculta. **Hoje** o 2º Encontro usa 6 marcas **fictícias** (`src/content/demo-sponsors.ts` + `src/assets/sponsors-ficticios/`, pedido do usuário em 2026-12-24 para ver a esteira); elas levam `[A VALIDAR]`, então o `npm run deploy` fica bloqueado até trocá-las pelos patrocinadores reais e apagar esses arquivos. Comportamento (pedido de 2026-12-23): a esteira corre da esquerda para a direita; ao passar o cursor (ou clicar/Enter) a logo cresce e sobe, a esteira para, o fundo da seção assume as cores do patrocinador (gradiente SVG por atributos `stop-color`/`fill`, que a CSP permite; cor do texto escolhida por contraste em `src/lib/color.ts`) e abaixo abre um painel com o texto.

## Segurança (obrigatória, não é opcional)

- **URL pública do build**: `NEXT_PUBLIC_SITE_URL` de produção fica em `.env.production` (versionado, só dados públicos), lido pelo `next build` dentro do `npm run deploy`; sem ele canonical/sitemap/JSON-LD sairiam com localhost.
- **Segredos**: nunca no código nem no git. Local: `.env.local` (Next) e `.dev.vars` (wrangler). Produção: `npx wrangler secret put NOME`. Toda variável nova entra **sem valor** no `.env.example` e no schema de `src/lib/env.ts`. `NEXT_PUBLIC_*` só para dados realmente públicos.
- **CSP com nonce** (`src/proxy.ts` + `src/lib/security/csp.ts`). Por isso:
  - todas as páginas renderizam por requisição (`await connection()` no layout raiz — não remover);
  - `cacheComponents`/PPR ficam **desligados** (incompatíveis com nonce);
  - nunca adicionar `'unsafe-inline'` ou `'unsafe-eval'` em `script-src` de produção;
  - origem de terceiros nova → adicionar só na diretiva específica e cobrir no teste `csp.test.ts`;
  - evitar a prop `style={}` (atributos de estilo inline são bloqueados); use classes Tailwind.
  - **não usar `next/image`**: ele injeta `style="color:transparent"` e a CSP bloqueia. Use `StaticImage` (`src/components/ui/StaticImage.tsx`) com imagens importadas de `src/assets/`, já no tamanho certo. O teste e2e de CSP falha se surgir estilo inline.
  - **Risco conhecido:** na Cloudflare, o `proxy.ts` (Node.js) é suportado pelo OpenNext como **experimental** (aviso no `cf:build`). Validado em 2026-12-09 e de novo em 2026-12-24 no preview (workerd): nonce por requisição, cabeçalhos e e2e OK (102 testes). Após qualquer atualização do Next/OpenNext, rode `npm run preview` e `E2E_BASE_URL=http://localhost:8787 npm run test:e2e`. Plano B se quebrar: mover a geração do nonce para um worker customizado que envolve `.open-next/worker.js`.
- **Limites do plano Free**: Worker ≤ 3 MiB gzip (medido: ~1,2 MiB em 2026-12-14 e 1,26 MiB em 2026-12-24 com `wrangler deploy --dry-run`; a CI imprime o tamanho) e 10 ms de CPU por requisição — medir no primeiro deploy (Workers Logs) antes de adicionar dependências pesadas no servidor.
- **Cabeçalhos estáticos** em `src/lib/security/headers.ts` (aplicados por `next.config.ts`) e espelhados em `public/_headers` para os assets. Mudou um, mude o outro.
- **Formulários**: Server Actions + schema zod validado **no servidor**; normalizar/limitar tamanho de cada campo; rate limiting (binding da Cloudflare); honeypot + Turnstile; consentimento obrigatório com link para `/privacidade`; erros genéricos para o usuário (nunca stack, nome de serviço ou mensagem do provedor); nunca logar o conteúdo enviado.
  - Fluxo único em `src/lib/forms/submit.ts` (honeypot → rate limit → zod → Turnstile → e-mail), chamado por `src/actions/forms.ts`. Schemas em `src/lib/validation/forms.ts`; limites em `src/lib/forms/limits.ts` (também usados no `maxLength` dos inputs).
  - Módulos importados por componentes de cliente (`lib/forms/state.ts`, `lib/forms/limits.ts`) não importam nada: não levar zod ou código de servidor ao navegador.
  - E-mail via API REST do Resend (`src/lib/mail.ts`, sem SDK), só texto puro, `reply_to` = quem enviou. `MAIL_TRANSPORT=log` não envia (só e2e/local).
  - Rate limiting: binding `FORMS_RATE_LIMITER` (`wrangler.jsonc`, 5/min por formulário e IP); fora da Cloudflare cai num limitador em memória.
  - Turnstile: script injetado pelo nosso bundle (`'strict-dynamic'`), `frame-src https://challenges.cloudflare.com`. A site key é lida em tempo de requisição (`TURNSTILE_SITE_KEY`); sem ela a página mostra os outros canais. O e2e usa as chaves de teste públicas da Cloudflare (`playwright.config.ts`) — nunca em produção.
  - Segredos de produção: `npx wrangler secret put` para `RESEND_API_KEY`, `MAIL_FROM`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
- **Dados pessoais mínimos**: nada de dados de saúde, CPF ou telefone obrigatório. Formulários enviam e-mail para contato@4healthedasi.com e não guardam em banco.
- **LGPD/cookies**: scripts de analytics/marketing só carregam após opt-in. Hoje não há nenhum, então o banner fica desligado (a estrutura em `components/consent/` existe para ligar quando houver). Vídeos do YouTube: `youtube-nocookie` + carregar só após clique.
- **HTML bruto proibido**: `dangerouslySetInnerHTML` é erro de lint. Única exceção prevista: JSON-LD, num único componente que escapa `<` (`<`) e traz `eslint-disable` com justificativa.
- **Links externos**: sempre `rel="noopener noreferrer"` (use o componente `ExternalLink`).
- **Fontes** auto-hospedadas via `next/font` — nada carregado do Google Fonts ou outras CDNs.
- **Dependências**: só pacotes conhecidos e mantidos; versão exata; `npm audit --audit-level=high` precisa passar; Dependabot ativo. Overrides em `package.json` precisam de comentário no PR explicando o motivo (hoje: `terser` corrigido, GHSA-6jpm-p5cq-9q44).

## Padrões de código

- Server Components por padrão; `"use client"` só onde há interatividade.
- Imports com alias `@/`; `import type` para tipos (lint exige).
- Componentes em PascalCase, um por arquivo; nomes de código e comentários em inglês, textos do site em pt-BR.
- Acessibilidade WCAG 2.2 AA: HTML semântico, um `h1` por página, foco visível, contraste da paleta já verificado; cada rota nova entra em `tests/e2e/accessibility.spec.ts`.
- Mobile-first; imagens otimizadas com `alt` descritivo (ou `alt=""` se decorativas).
- Imagens: originais brutos ficam em `_insumos/` (fora do git); versões redimensionadas (≈2× o tamanho exibido) vão para `src/assets/`. Logos oficiais não podem ser redesenhados — só recortados, redimensionados ou ter o fundo sólido removido (versões oficiais para fundo escuro enviadas em 2026-12-14). Grupo EDASI linka para https://institutoedasi.com.br/.
- Redes sociais (LinkedIn, Instagram) aparecem no rodapé **sem link** até a equipe enviar os perfis oficiais: preencher `url` em `src/content/site.ts`.
- Dados institucionais (contato, menu, endereço) vivem em `src/content/site.ts`; valores ainda não confirmados ficam `null`/vazios e a interface os esconde.
- Antes de usar uma API do Next.js, leia o guia em `node_modules/next/dist/docs/` (a versão instalada difere do conhecimento prévio).

## Identidade visual

Paleta: preto `#000000`, azul profundo `#050B15` (fundos), azul tecnológico `#10243E`, dourado `#DDB34F` (títulos/destaques), amarelo `#F4B94E` (número 4 e ações), branco `#FFFFFF`, cinza claro `#B8C1CC` (texto secundário). Tipografia: Roboto (pesos 800–900, espaçamento apertado) nos títulos e Inter no texto (escolha do usuário em 2026-12-19, inspirada em redeprimavera.com.br e facla.edu.br; antes era Plus Jakarta Sans). Visual: ondas digitais e circuitos discretos, detalhes dourados; fotos de pessoas em contexto de saúde e tecnologia (ilustrativas permitidas, ver "Regras de conteúdo"); evitar cadeados, escudos e hackers encapuzados.

- **Vitrine de vidro (pedido do usuário em 2026-12-23)**: o usuário aprovou a página `/agenda` e os quatro blocos de acesso rápido abaixo do hero (`QuickLinks`) — **manter**; o resto foi refeito (o rodapé também, a pedido: um painel de vidro **compacto** — o usuário achou a versão com assinatura gigante grande demais; rejeitou também qualquer colagem de fotos no topo do Quem somos, a órbita do "4" e o hero com foto em moldura) inspirado em https://www.noth.in/ (grade editorial, títulos enormes, rótulos entre parênteses `( Quem somos )` via `Label`, listas numeradas com linhas finas, marquee de texto gigante) e https://beetogreen.com/en (cabeçalho em barra flutuante, cards empilhando no scroll, títulos que sobem ao rolar). Painéis de vidro em `globals.css`: `glass` (escuro, sobre navy/fotos), `glass-ink` (navy translúcido, garante texto branco legível), `glass-light` (sobre marfim), `glass-frost` (claro quase opaco, para painéis claros sobre fundo escuro/colorido — `glass-light` fica cinza sobre navy e reprova contraste), mais `glass-gloss`, `glass-reflect` (reflexo no hover) e `glass-sweep` (reflexo em loop). Atrás do vidro: `Aurora` (manchas de cor). O cabeçalho é uma barra `glass-ink` flutuante; todo topo de página sobe `-mt-[4.5rem]` para ficar sob ela.
- **Ritmo claro/escuro (pedido do usuário em 2026-12-17: "muito genérico e escuro")**: cabeçalho, topo das páginas, blocos de destaque e rodapé escuros (o logo oficial só existe para fundo escuro, assim como o do Grupo EDASI); seções de conteúdo em marfim `#F8F6F1`; faixa dourada de CTA (o usuário aprovou essa faixa e o rodapé — manter).
- **Tons** em `globals.css`: cada seção usa `tone-dark`, `tone-light` ou `tone-gold` (ou a prop `tone` de `Section`), e os componentes usam as cores semânticas `text-fg`, `text-fg-muted`, `text-accent`, `bg-card`, `border-line`, `bg-surface`. Não usar `text-white`/`text-mist`/`text-gold` em componentes que podem cair em fundo claro: dourado como **texto** em fundo claro é `#7A5C0E` (`text-accent`), o `#DDB34F` reprova contraste.
- **Animações só em CSS** (`globals.css`): `enter*` (entrada ao carregar), `reveal` (ao rolar, via `animation-timeline: view()`, navegadores sem suporte só mostram o conteúdo), `pulse-line`/`node-pulse`/`spin-slow` (SVG), `marquee`, `card-hover`, `word-rise` (título palavra por palavra, via `AnimatedTitle`), `morph`/`clip-up`/`orbit` (molduras e órbitas), `reveal-left`/`reveal-right`/`reveal-zoom`, `shine` (botões), a barra `scroll-progress` no cabeçalho, `scroll-word` (palavras acendendo ao rolar, via `ScrollWords`), `word-rise-scroll` (`AnimatedTitle trigger="scroll"`), `glass-sweep` e `marquee-reverse`. Cards empilhados (`PillarsStack`) usam `position: sticky`: a seção não pode ter `overflow-hidden` (use `overflow-clip`). Nada de bibliotecas de animação (estilos inline são bloqueados pela CSP). Atrasos/durações por classe arbitrária estática (`[animation-delay:120ms]`). Tudo para com `prefers-reduced-motion`; o axe roda com movimento reduzido e `motion.spec.ts` verifica as animações.
- **Heros diferentes por página (pedido do usuário em 2026-12-19: "estão todas iguais")**: a home tem título gigante sobre ondas digitais animadas em SVG (`hero-art/HeroWaves`: ondas deslizando, batimento cardíaco, circuito no canto; escolha do usuário em 2026-12-24, sem foto) e painel de vidro; `/contato` é uma tela única (título + canais em linhas grandes à esquerda, formulário em vidro à direita); cada página interna usa `PageIntro` (título gigante + ilustração numa vitrine de vidro) com um `tone` (`night`, `blue`, `ivory`) e uma ilustração própria em `components/sections/hero-art/`; `/agenda` tem topo próprio (`AgendaHero`: título gigante, chips de data/local/inscrições, pilha de ingressos com contagem, código de barras e selo giratório, "2027" vazado ao fundo; pedido de 2026-12-24 — o usuário gosta do ingresso), depois o card do evento, a faixa `EventMarquee` e a esteira; `PageHeader` ficou só para as páginas legais (Quem somos sem ilustração — só tipografia, `PageIntro` sem `art`; palavras "Conteúdo/Educação/Relacionamento" acendendo em ciclo, ingresso do evento, perfis de parceiro). Não voltar a um cabeçalho único para todas.
