# WellnessThesis — Progresso (Astro + Sanity + Cloudflare Pages)

**Última atualização:** 2026-12-24  
**Status geral:** Fase 2 validada — iniciando Fase 3 (Deploy Cloudflare Pages)  
**Prazo crítico:** Migração completa e testada antes de 20/01/2027

---

## Fase 1 — Fundação (regras, arquitetura, Zod, páginas institucionais, SEO técnico)
- [x] Criar estrutura `.agent/` (antigravityrules, PROGRESS, DIARY)
- [x] Criar projeto Astro (comando manual)
- [x] Configurar TypeScript estrito + Zod (`src/lib/env.ts`)
- [x] Criar `.env.example` e garantir `.env` no `.gitignore`
- [x] Criar páginas institucionais: /about, /contact, /privacy-policy, /affiliate-disclosure
- [x] Footer global com links para as 4 páginas
- [x] Integração `@astrojs/sitemap` + `public/robots.txt`
- [x] Layout base com SEO (title, meta description, canonical, Open Graph)
- [x] Componente de Affiliate Disclosure reutilizável
- [x] Verificar build local sem erros

## Fase 2 — Sanity + Conteúdo + Layout de Posts
- [x] Criar projeto Sanity (comando manual) e anotar Project ID / Dataset (`l9pc4g4f` / `production`)
- [x] Schema Sanity: post + produtos afiliados embutidos + categorias (`studio/schemaTypes/`)
- [x] Client Sanity + queries GROQ + validação Zod nas fronteiras (`astro.config.mjs`, `src/lib/schemas.ts`, `src/lib/sanity.ts`)
- [x] Migrar os 6 posts preservando slugs e imagens (4 categorias + 6 posts importados via `scripts/migrate-wp.mjs`)
- [x] Novo layout de post com Product Callout / Inline Review Box (`ProductCallout.astro`, `PortableTextImage.astro`, `PostLayout.astro`, `post/[slug].astro`)
- [x] Home com listagem dinâmica + disclosure (destaque Mitolyn removido por decisão do usuário)
- [ ] Webhook Sanity → Cloudflare Pages (rebuild automático)
- [x] Validar build com dados reais

## Fase 3 — Deploy + Domínio + Cutover
- [ ] Deploy no Cloudflare Pages (endereço temporário)
- [ ] Testes: URLs/slugs, imagens, Analytics (mesmo ID), mobile, Core Web Vitals
- [ ] Apontar domínio (nameservers Cloudflare, preservar e-mail se existir)
- [ ] HTTPS + Search Console + sitemap
- [ ] Checklist final de links e redirects 301 (se necessário)
- [ ] Cancelar Hostinger somente após tudo estável

## Fase 4 — Conteúdo recorrente
- [ ] Publicar até atingir 10–12 artigos originais no nicho
- [ ] Manter frequência e qualidade para Amazon Associates

## Fase 5 — Pré-submissão AdSense + Amazon
- [ ] Checklist técnico final (páginas institucionais, disclosure, Analytics, SEO)
- [ ] Revisar requisitos Amazon Associates (conteúdo atualizado, 3 vendas em 180 dias)
- [ ] Revisar requisitos AdSense

## Bloqueios / Observações
- Build local no Windows requer `@astrojs/compiler-binding-wasm32-wasi@0.6.0` (`--force --no-save`) como fallback caso o Windows Application Control bloqueie `astro.win32-x64-msvc.node` (`ERR_DLOPEN_FAILED`).
- `npx modern-web-guidance@latest` não pôde ser executado no sandbox offline (`ENOTFOUND`/`ENOTCACHED`).