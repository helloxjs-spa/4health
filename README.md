# 4Health — site institucional

Site da 4Health (uma empresa do Grupo EDASI): Next.js 16 + TypeScript + Tailwind, hospedado em Cloudflare Workers via OpenNext.

## Começando

Requisitos: Node 22 (`.nvmrc`) e npm.

```bash
npm ci
cp .env.example .env.local   # preencha os valores
npm run dev                  # http://localhost:3000
```

## Antes de abrir um PR

```bash
npm run check        # lint, tipos, formatação e testes unitários
npm run build && npm run test:e2e
```

## Cloudflare

```bash
npm run preview      # build + runtime da Cloudflare em http://localhost:8787
npx wrangler login   # uma vez, para deploy
npm run deploy
```

Segredos de produção: `npx wrangler secret put NOME` — nunca no repositório.

Convenções, regras de conteúdo e de segurança: veja [CLAUDE.md](CLAUDE.md).
