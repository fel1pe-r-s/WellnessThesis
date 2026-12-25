# Diário — WellnessThesis (Astro + Sanity)

Append-only. Sempre adicione no final. Serve para retomar após limite de tokens.

---

### 2026-12-16 — Criação da estrutura de controle
**Feito:** Definidos `.antigravityrules`, PROGRESS.md e DIARY.md iniciais. Stack confirmada: Astro + Sanity + Cloudflare Pages (sem Next.js).
**Decisões:** 
- Zero-Context-Reload obrigatório.
- npm install sempre manual.
- Produtos afiliados embutidos nos posts (sem catálogo separado).
- 4 páginas institucionais separadas.
- Baseline 2024 via Modern Web Guidance.
**Próximo:** Iniciar Fase 1 — criar projeto Astro e estrutura base.
**Arquivos alterados:** `.agent/*` (novos).

### 2026-12-16 13:55
**Feito:** Lidos `.agent/PROGRESS.md`, `.agent/DIARY.md` e `.agent/.antigravityrules`; confirmada a estrutura `.agent/` e inspecionada a raiz do workspace (`.git`, `.gitignore`, `.env.exemplo` vazio, pasta `antigo/`). Preparados os comandos manuais para criação do projeto Astro (em pasta temporária para evitar sobrescrita de `.agent/` e `antigo/`) e instalação de `zod` e `@astrojs/sitemap`.
**Decisões:** 
- Como a raiz já contém `.agent/`, `antigo/` e `.gitignore`, usar `_astro_tmp` com `--no-git --no-install` e mover apenas os arquivos do Astro para a raiz antes de rodar `npm install`, evitando que `create-astro` peça para limpar `.`.
- Instalar `zod` e `@astrojs/sitemap` junto nessa etapa manual para liberar os itens 3–10 da Fase 1 sem nova pausa de `npm install`.
**Próximo:** Aguardar o usuário executar os comandos manuais e confirmar; em seguida definir a estrutura completa de pastas, criar `src/lib/env.ts`, `.env.example`, `.gitignore`, `SEO.astro`, `BaseLayout.astro`, `Footer.astro`, `AffiliateDisclosure.astro`, `robots.txt`, `astro.config.mjs` e as 4 páginas institucionais.
**Arquivos alterados:** `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-24 21:43
**Feito:** Criado `wrangler.jsonc` na raiz apontando `assets.directory` para `./dist` para deploy estático via Cloudflare Workers with Static Assets (`npx wrangler deploy`), sem necessidade do adapter `@astrojs/cloudflare`.
**Decisões:** 
- Seguir o padrão atual da documentação Cloudflare/Astro (`Workers with Static Assets` + `wrangler.jsonc`) para site 100% estático.
**Próximo:** Usuário commitar (`wrangler.jsonc`, `.agent/PROGRESS.md`, `.agent/DIARY.md`), dar `git push` e concluir o deploy no Cloudflare (`npm run build` + `npx wrangler deploy`).
**Arquivos alterados:** `wrangler.jsonc`, `.agent/DIARY.md`.

### 2026-12-24 22:17
**Feito:** Atualizado o e-mail de contato para `contato@wellnessthesis.com` em `src/pages/contact.astro` e `src/pages/privacy-policy.astro`.
**Decisões:** 
- Manter endereço único de contato em todas as páginas institucionais.
**Próximo:** Usuário revisar, commitar e enviar para o Git (`git push`) junto com a conferência do deploy no Cloudflare.
**Arquivos alterados:** `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `.agent/DIARY.md`.

### 2026-12-16 15:24
**Feito:** Aplicado o design visual original do WellnessThesis com base no print enviado pelo usuário: paleta verde (`#569e14`/`#65c914`) + navy escuro (`#0b1623`), títulos serifados + labels sans-serif, `Header.astro` com wordmark verde e pill CTA, Home (`src/pages/index.astro`) com Hero Featured Insight ("Read Full Research"), faixa escura "CURATED SOLUTIONS" preparada para produtos Amazon (sem Mitolyn), grid "Recent Insights" ("Explore More" + "Continue Exploration") e barra lateral (bloco Amazon Associates + lista de posts recentes). Adicionado JSON-LD `Article` e disclosure automático apenas em posts com `productCallout` em `PostLayout.astro` / `post/[slug].astro`. Removidas todas as menções ao ClickBank dos textos de disclosure e privacidade (foco 100% Amazon Associates).
**Decisões:** 
- Manter "CURATED SOLUTIONS" e o bloco escuro da sidebar preparados visualmente para futuros produtos Amazon Associates, com link para `/affiliate-disclosure` enquanto não há produtos cadastrados.
- `PostLayout.astro` exibe `<AffiliateDisclosure variant="compact" />` automaticamente quando o corpo do post contém blocos `productCallout`.
**Próximo:** Usuário validar `npm run build` (e `npm run dev` para conferir o visual no navegador) com os dados reais do Sanity, e configurar o webhook Sanity → Cloudflare Pages.
**Arquivos alterados:** `src/styles/global.css`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/AffiliateDisclosure.astro`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `src/pages/affiliate-disclosure.astro`, `src/layouts/PostLayout.astro`, `src/pages/post/[slug].astro`, `.agent/DIARY.md`.

### 2026-12-16 15:25
**Feito:** Gerados `public/assets/logo-icon.png` (256x256) e `public/favicon.png` (64x64) a partir do ícone enviado pelo usuário (recortado sem margem externa nem marca d'água). Atualizados `Header.astro`, `Footer.astro` e `BaseLayout.astro` para usar o logo e os favicons.
**Decisões:** 
- Usar apenas o ícone sem texto (3ª imagem) junto ao wordmark `WellnessThesis` em texto, pois as imagens horizontais enviadas traziam o nome antigo (`HealthThesis`).
**Próximo:** Usuário rodar `npm run build` e `npm run dev` para validar o visual completo e os 6 posts, e configurar o webhook Sanity → Cloudflare Pages.
**Arquivos alterados:** `public/assets/logo-icon.png`, `public/favicon.png`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/layouts/BaseLayout.astro`, `.agent/DIARY.md`.

### 2026-12-24 21:32
**Feito:** Build com dados reais confirmado pelo usuário e marcado em `PROGRESS.md`. Iniciando Fase 3 (Deploy no Cloudflare Pages + Webhook Sanity → Cloudflare Pages).
**Decisões:** 
- Configurar Deploy Hook no Cloudflare Pages assim que o projeto for criado para fechar também o webhook automático do Sanity.
**Próximo:** Usuário revisar e aprovar commit/push para o repositório Git, criar o projeto no Cloudflare Pages (`npm run build`, saída `dist`, `NODE_VERSION=22` + variáveis `PUBLIC_*`) e gerar o Deploy Hook para o webhook do Sanity.
**Arquivos alterados:** `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-24 21:43
**Feito:** Criado `wrangler.jsonc` na raiz apontando `assets.directory` para `./dist` para deploy estático via Cloudflare Workers with Static Assets (`npx wrangler deploy`), sem necessidade do adapter `@astrojs/cloudflare`.
**Decisões:** 
- Seguir o padrão atual da documentação Cloudflare/Astro (`Workers with Static Assets` + `wrangler.jsonc`) para site 100% estático.
**Próximo:** Usuário commitar (`wrangler.jsonc`, `.agent/PROGRESS.md`, `.agent/DIARY.md`), dar `git push` e concluir o deploy no Cloudflare (`npm run build` + `npx wrangler deploy`).
**Arquivos alterados:** `wrangler.jsonc`, `.agent/DIARY.md`.

### 2026-12-24 22:17
**Feito:** Atualizado o e-mail de contato para `contato@wellnessthesis.com` em `src/pages/contact.astro` e `src/pages/privacy-policy.astro`.
**Decisões:** 
- Manter endereço único de contato em todas as páginas institucionais.
**Próximo:** Usuário revisar, commitar e enviar para o Git (`git push`) junto com a conferência do deploy no Cloudflare.
**Arquivos alterados:** `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `.agent/DIARY.md`.

### 2026-12-16 14:09
**Feito:** Concluída a implementação dos itens 3 a 10 da Fase 1: estrutura de pastas (`src/components/ui/`, `src/layouts/`, `src/lib/`, `src/pages/`, `src/styles/`, `public/assets/`), `src/lib/env.ts` com validação Zod (`PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, `PUBLIC_GA_MEASUREMENT_ID`), `.env.example`, `.gitignore` atualizado (`.env`, `.env.*`, `!.env.example`, `/dist`, `/.astro/`), `package.json` renomeado para `wellness-thesis`, `astro.config.mjs` com `@astrojs/sitemap` (`site: 'https://wellnessthesis.com'`), `public/robots.txt`, `src/styles/global.css`, `src/components/SEO.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/AffiliateDisclosure.astro`, `src/layouts/BaseLayout.astro`, atualização de `src/pages/index.astro` e criação das 4 páginas institucionais (`/about`, `/contact`, `/privacy-policy`, `/affiliate-disclosure`). Testado `src/lib/env.ts` diretamente em Node (falha sem variáveis obrigatórias e passa com variáveis válidas) e `git check-ignore` para `.env`/`.env.local`/`.env.example`.
**Decisões:** 
- `src/lib/env.ts` lê `import.meta.env` com fallback para `process.env` para funcionar tanto no build Astro quanto em scripts Node diretos.
- `PUBLIC_GA_MEASUREMENT_ID` mantido opcional no schema Zod com validação de formato `^G-[A-Z0-9]+$` quando preenchido, evitando bloqueio se Analytics não estiver configurado localmente, enquanto `PUBLIC_SANITY_PROJECT_ID` falha cedo no build se ausente.
- `astro.win32-x64-msvc.node` foi bloqueado por Application Control policy no sandbox (`ERR_DLOPEN_FAILED`); registrado em `PROGRESS.md` para validação manual do `npm run build` pelo usuário.
- Não foi possível consultar o CLI `npx modern-web-guidance@latest` no sandbox sem rede/cache (`ENOTFOUND`/`ENOTCACHED`); aplicados padrões semânticos Baseline 2024 diretamente.
**Próximo:** Usuário validar `npm run build` localmente (criando `.env` temporário a partir de `.env.example` e, se o Windows bloquear `.node`, instalando `@astrojs/compiler-binding-wasm32-wasi` manualmente), revisar alterações para commit da Fase 1 e só então iniciar a Fase 2.
**Arquivos alterados:** `package.json`, `.gitignore`, `.env.example`, `astro.config.mjs`, `public/robots.txt`, `public/assets/.gitkeep`, `src/components/ui/.gitkeep`, `src/lib/env.ts`, `src/styles/global.css`, `src/components/SEO.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/AffiliateDisclosure.astro`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `src/pages/affiliate-disclosure.astro`, `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-16 14:25
**Feito:** Fase 1 concluída e verificada. Usuário instalou `@astrojs/compiler-binding-wasm32-wasi@0.6.0 --force --no-save` e `npm run build` concluiu com sucesso (`5 page(s) built in 1.17s` + `sitemap-index.xml`).
**Decisões:** 
- Manter `@astrojs/compiler-binding-wasm32-wasi` fora do `package.json` (`--no-save`) para não afetar o build Linux do Cloudflare Pages, documentando o fallback local em `PROGRESS.md`.
**Próximo:** Aguardar revisão/aprovação do usuário para commit da Fase 1 e iniciar Fase 2 (criação manual do projeto Sanity e anotação de Project ID / Dataset).
**Arquivos alterados:** `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-24 21:43
**Feito:** Criado `wrangler.jsonc` na raiz apontando `assets.directory` para `./dist` para deploy estático via Cloudflare Workers with Static Assets (`npx wrangler deploy`), sem necessidade do adapter `@astrojs/cloudflare`.
**Decisões:** 
- Seguir o padrão atual da documentação Cloudflare/Astro (`Workers with Static Assets` + `wrangler.jsonc`) para site 100% estático.
**Próximo:** Usuário commitar (`wrangler.jsonc`, `.agent/PROGRESS.md`, `.agent/DIARY.md`), dar `git push` e concluir o deploy no Cloudflare (`npm run build` + `npx wrangler deploy`).
**Arquivos alterados:** `wrangler.jsonc`, `.agent/DIARY.md`.

### 2026-12-24 22:17
**Feito:** Atualizado o e-mail de contato para `contato@wellnessthesis.com` em `src/pages/contact.astro` e `src/pages/privacy-policy.astro`.
**Decisões:** 
- Manter endereço único de contato em todas as páginas institucionais.
**Próximo:** Usuário revisar, commitar e enviar para o Git (`git push`) junto com a conferência do deploy no Cloudflare.
**Arquivos alterados:** `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `.agent/DIARY.md`.

### 2026-12-16 15:24
**Feito:** Aplicado o design visual original do WellnessThesis com base no print enviado pelo usuário: paleta verde (`#569e14`/`#65c914`) + navy escuro (`#0b1623`), títulos serifados + labels sans-serif, `Header.astro` com wordmark verde e pill CTA, Home (`src/pages/index.astro`) com Hero Featured Insight ("Read Full Research"), faixa escura "CURATED SOLUTIONS" preparada para produtos Amazon (sem Mitolyn), grid "Recent Insights" ("Explore More" + "Continue Exploration") e barra lateral (bloco Amazon Associates + lista de posts recentes). Adicionado JSON-LD `Article` e disclosure automático apenas em posts com `productCallout` em `PostLayout.astro` / `post/[slug].astro`. Removidas todas as menções ao ClickBank dos textos de disclosure e privacidade (foco 100% Amazon Associates).
**Decisões:** 
- Manter "CURATED SOLUTIONS" e o bloco escuro da sidebar preparados visualmente para futuros produtos Amazon Associates, com link para `/affiliate-disclosure` enquanto não há produtos cadastrados.
- `PostLayout.astro` exibe `<AffiliateDisclosure variant="compact" />` automaticamente quando o corpo do post contém blocos `productCallout`.
**Próximo:** Usuário validar `npm run build` (e `npm run dev` para conferir o visual no navegador) com os dados reais do Sanity, e configurar o webhook Sanity → Cloudflare Pages.
**Arquivos alterados:** `src/styles/global.css`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/AffiliateDisclosure.astro`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `src/pages/affiliate-disclosure.astro`, `src/layouts/PostLayout.astro`, `src/pages/post/[slug].astro`, `.agent/DIARY.md`.

### 2026-12-16 15:25
**Feito:** Gerados `public/assets/logo-icon.png` (256x256) e `public/favicon.png` (64x64) a partir do ícone enviado pelo usuário (recortado sem margem externa nem marca d'água). Atualizados `Header.astro`, `Footer.astro` e `BaseLayout.astro` para usar o logo e os favicons.
**Decisões:** 
- Usar apenas o ícone sem texto (3ª imagem) junto ao wordmark `WellnessThesis` em texto, pois as imagens horizontais enviadas traziam o nome antigo (`HealthThesis`).
**Próximo:** Usuário rodar `npm run build` e `npm run dev` para validar o visual completo e os 6 posts, e configurar o webhook Sanity → Cloudflare Pages.
**Arquivos alterados:** `public/assets/logo-icon.png`, `public/favicon.png`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/layouts/BaseLayout.astro`, `.agent/DIARY.md`.

### 2026-12-24 21:32
**Feito:** Build com dados reais confirmado pelo usuário e marcado em `PROGRESS.md`. Iniciando Fase 3 (Deploy no Cloudflare Pages + Webhook Sanity → Cloudflare Pages).
**Decisões:** 
- Configurar Deploy Hook no Cloudflare Pages assim que o projeto for criado para fechar também o webhook automático do Sanity.
**Próximo:** Usuário revisar e aprovar commit/push para o repositório Git, criar o projeto no Cloudflare Pages (`npm run build`, saída `dist`, `NODE_VERSION=22` + variáveis `PUBLIC_*`) e gerar o Deploy Hook para o webhook do Sanity.
**Arquivos alterados:** `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-24 21:43
**Feito:** Criado `wrangler.jsonc` na raiz apontando `assets.directory` para `./dist` para deploy estático via Cloudflare Workers with Static Assets (`npx wrangler deploy`), sem necessidade do adapter `@astrojs/cloudflare`.
**Decisões:** 
- Seguir o padrão atual da documentação Cloudflare/Astro (`Workers with Static Assets` + `wrangler.jsonc`) para site 100% estático.
**Próximo:** Usuário commitar (`wrangler.jsonc`, `.agent/PROGRESS.md`, `.agent/DIARY.md`), dar `git push` e concluir o deploy no Cloudflare (`npm run build` + `npx wrangler deploy`).
**Arquivos alterados:** `wrangler.jsonc`, `.agent/DIARY.md`.

### 2026-12-24 22:17
**Feito:** Atualizado o e-mail de contato para `contato@wellnessthesis.com` em `src/pages/contact.astro` e `src/pages/privacy-policy.astro`.
**Decisões:** 
- Manter endereço único de contato em todas as páginas institucionais.
**Próximo:** Usuário revisar, commitar e enviar para o Git (`git push`) junto com a conferência do deploy no Cloudflare.
**Arquivos alterados:** `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `.agent/DIARY.md`.

### 2026-12-16 14:46
**Feito:** Inspecionado o Sanity Studio criado em `studio/` (`projectId: 'l9pc4g4f'`, `dataset: 'production'`). Registrados os schemas `post`, `category` e `blockContent` (com `productCallout` embutido) em `studio/schemaTypes/`, ajustado o título do Studio para `WellnessThesis` em `studio/sanity.config.ts` e validado `tsc --noEmit` em `studio/` com 0 erros.
**Decisões:** 
- Consolidar os schemas dentro de `studio/schemaTypes/` (seguindo a arquitetura standalone recomendada no guia oficial do Sanity) mantendo a estrutura limpa para `sanity schemas deploy` e `sanity deploy`.
**Próximo:** Usuário atualizar `.env` com `PUBLIC_SANITY_PROJECT_ID=l9pc4g4f` e `PUBLIC_SANITY_DATASET=production`, fazer deploy do schema no `studio/` e instalar os pacotes `@sanity/astro`, `astro-portabletext`, `@sanity/image-url` e `groq` na raiz para conectar o frontend Astro.
**Arquivos alterados:** `studio/sanity.config.ts`, `studio/schemaTypes/index.ts`, `studio/schemaTypes/post.ts`, `studio/schemaTypes/category.ts`, `studio/schemaTypes/blockContent.ts`, `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-16 14:52
**Feito:** Configurado `@sanity/astro` em `astro.config.mjs` (usando `loadEnv` do Vite + `apiVersion: '2026-12-16'`), atualizado `tsconfig.json` com `@sanity/astro/module` (excluindo `studio/` e `sanity/`), criados `src/lib/schemas.ts` (schemas Zod para `postSummary`, `postDetail`, `category`, `sanityImage`, `productCallout`) e `src/lib/sanity.ts` (`urlFor`, `getAllPosts`, `getAllPostSlugs`, `getPostBySlug`). Validado `postDetailSchema.parse` em Node.
**Decisões:** 
- Manter validação Zod enxuta apenas na fronteira (`src/lib/sanity.ts`), projetando `slug.current` direto nas queries GROQ para tipos internos limpos.
- Notado que `npm install` removeu o `@astrojs/compiler-binding-wasm32-wasi` instalado com `--no-save`; necessário reinstalar após novos `npm install` no Windows se o Smart App Control bloquear o `.node`.
**Próximo:** Usuário reinstalar `@astrojs/compiler-binding-wasm32-wasi@0.6.0 --force --no-save` (se necessário para build local) e confirmar se já rodou `npx sanity schemas deploy` em `studio/` e cadastrou/migrou conteúdo, para então criarmos `ProductCallout.astro`, `PostLayout.astro`, `src/pages/post/[slug].astro` e o destaque Mitolyn na Home.
**Arquivos alterados:** `astro.config.mjs`, `tsconfig.json`, `src/lib/schemas.ts`, `src/lib/sanity.ts`, `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-16 15:02
**Feito:** Implementados `ProductCallout.astro` (reutilizável tanto em Portable Text quanto direto via props, com `rel="sponsored noopener noreferrer"`), `PortableTextImage.astro`, `PostLayout.astro` (com `ogType="article"`, `ogImage`, `AffiliateDisclosure`, categorias e imagem hero com `fetchpriority="high"`), rota dinâmica `src/pages/post/[slug].astro` e atualização de `src/pages/index.astro` com destaque Mitolyn + disclosure + listagem dinâmica de posts do Sanity.
**Decisões:** 
- `ProductCallout.astro` aceita tanto `node` (Portable Text) quanto props diretas (`name`, `url`, `description`, `price`, `image`) para reutilizar o mesmo componente no destaque Mitolyn da Home.
- URL do Mitolyn na Home mantida com placeholder seguro (`/affiliate-disclosure`) até o usuário informar o hoplink real do ClickBank.
**Próximo:** Migrar os 6 posts existentes preservando slugs e imagens (usuário informar origem/backup dos 6 posts ou cadastrar via Sanity Studio), depois configurar webhook Sanity → Cloudflare Pages e validar build com dados reais.
**Arquivos alterados:** `src/components/ProductCallout.astro`, `src/components/PortableTextImage.astro`, `src/layouts/PostLayout.astro`, `src/pages/post/[slug].astro`, `src/pages/index.astro`, `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-16 15:09
**Feito:** Removido o destaque Mitolyn de `src/pages/index.astro` (mantendo `<AffiliateDisclosure variant="banner" />` e listagem de posts). Criado `scripts/migrate-wp.mjs` para extrair categorias e posts da REST API do WordPress (`https://painel.wellnessthesis.com/wp-json/wp/v2`), converter HTML (incluindo `<figure>`/`<img>` inline) para Portable Text via `@portabletext/html` + `jsdom` e gerar `scripts/.tmp/migration.ndjson` com IDs determinísticos e `_sanityAsset` para upload de imagens. Adicionado `/scripts/.tmp/` ao `.gitignore`. Testada a transformação offline em Node com sucesso.
**Decisões:** 
- Usar `@portabletext/html` + `jsdom` já presentes em `node_modules/` para evitar novo `npm install` (que limparia o fallback WASM local).
- Usar `sanity dataset import ... --replace` com `_sanityAsset` para upload automático de imagens e idempotência na re-execução.
**Próximo:** Usuário rodar `node scripts/migrate-wp.mjs` e `npx sanity dataset import` em `studio/` para importar os posts do WordPress, depois validar o build com dados reais e configurar o webhook Sanity → Cloudflare Pages.
**Arquivos alterados:** `src/pages/index.astro`, `.gitignore`, `scripts/migrate-wp.mjs`, `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-16 15:11
**Feito:** Migração WordPress → Sanity executada com sucesso pelo usuário (`node scripts/migrate-wp.mjs` + `npx sanity dataset import`). Importados 10 documentos (4 categorias e 6 posts com todos os slugs preservados e imagens enviadas para o CDN do Sanity, 0 avisos).
**Decisões:** 
- Preservar os 6 slugs originais exatamente como estavam no WordPress para evitar necessidade de redirects 301 nas rotas `/post/[slug]`.
**Próximo:** Usuário validar `npm run build` com os dados reais do Sanity (gerando as 6 páginas `/post/<slug>` + `sitemap-0.xml`), e configurar o webhook Sanity → Cloudflare Pages (Deploy Hook).
**Arquivos alterados:** `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-24 21:43
**Feito:** Criado `wrangler.jsonc` na raiz apontando `assets.directory` para `./dist` para deploy estático via Cloudflare Workers with Static Assets (`npx wrangler deploy`), sem necessidade do adapter `@astrojs/cloudflare`.
**Decisões:** 
- Seguir o padrão atual da documentação Cloudflare/Astro (`Workers with Static Assets` + `wrangler.jsonc`) para site 100% estático.
**Próximo:** Usuário commitar (`wrangler.jsonc`, `.agent/PROGRESS.md`, `.agent/DIARY.md`), dar `git push` e concluir o deploy no Cloudflare (`npm run build` + `npx wrangler deploy`).
**Arquivos alterados:** `wrangler.jsonc`, `.agent/DIARY.md`.

### 2026-12-24 22:17
**Feito:** Atualizado o e-mail de contato para `contato@wellnessthesis.com` em `src/pages/contact.astro` e `src/pages/privacy-policy.astro`.
**Decisões:** 
- Manter endereço único de contato em todas as páginas institucionais.
**Próximo:** Usuário revisar, commitar e enviar para o Git (`git push`) junto com a conferência do deploy no Cloudflare.
**Arquivos alterados:** `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `.agent/DIARY.md`.

### 2026-12-16 15:24
**Feito:** Aplicado o design visual original do WellnessThesis com base no print enviado pelo usuário: paleta verde (`#569e14`/`#65c914`) + navy escuro (`#0b1623`), títulos serifados + labels sans-serif, `Header.astro` com wordmark verde e pill CTA, Home (`src/pages/index.astro`) com Hero Featured Insight ("Read Full Research"), faixa escura "CURATED SOLUTIONS" preparada para produtos Amazon (sem Mitolyn), grid "Recent Insights" ("Explore More" + "Continue Exploration") e barra lateral (bloco Amazon Associates + lista de posts recentes). Adicionado JSON-LD `Article` e disclosure automático apenas em posts com `productCallout` em `PostLayout.astro` / `post/[slug].astro`. Removidas todas as menções ao ClickBank dos textos de disclosure e privacidade (foco 100% Amazon Associates).
**Decisões:** 
- Manter "CURATED SOLUTIONS" e o bloco escuro da sidebar preparados visualmente para futuros produtos Amazon Associates, com link para `/affiliate-disclosure` enquanto não há produtos cadastrados.
- `PostLayout.astro` exibe `<AffiliateDisclosure variant="compact" />` automaticamente quando o corpo do post contém blocos `productCallout`.
**Próximo:** Usuário validar `npm run build` (e `npm run dev` para conferir o visual no navegador) com os dados reais do Sanity, e configurar o webhook Sanity → Cloudflare Pages.
**Arquivos alterados:** `src/styles/global.css`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/AffiliateDisclosure.astro`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `src/pages/affiliate-disclosure.astro`, `src/layouts/PostLayout.astro`, `src/pages/post/[slug].astro`, `.agent/DIARY.md`.

### 2026-12-16 15:25
**Feito:** Gerados `public/assets/logo-icon.png` (256x256) e `public/favicon.png` (64x64) a partir do ícone enviado pelo usuário (recortado sem margem externa nem marca d'água). Atualizados `Header.astro`, `Footer.astro` e `BaseLayout.astro` para usar o logo e os favicons.
**Decisões:** 
- Usar apenas o ícone sem texto (3ª imagem) junto ao wordmark `WellnessThesis` em texto, pois as imagens horizontais enviadas traziam o nome antigo (`HealthThesis`).
**Próximo:** Usuário rodar `npm run build` e `npm run dev` para validar o visual completo e os 6 posts, e configurar o webhook Sanity → Cloudflare Pages.
**Arquivos alterados:** `public/assets/logo-icon.png`, `public/favicon.png`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/layouts/BaseLayout.astro`, `.agent/DIARY.md`.

### 2026-12-24 21:32
**Feito:** Build com dados reais confirmado pelo usuário e marcado em `PROGRESS.md`. Iniciando Fase 3 (Deploy no Cloudflare Pages + Webhook Sanity → Cloudflare Pages).
**Decisões:** 
- Configurar Deploy Hook no Cloudflare Pages assim que o projeto for criado para fechar também o webhook automático do Sanity.
**Próximo:** Usuário revisar e aprovar commit/push para o repositório Git, criar o projeto no Cloudflare Pages (`npm run build`, saída `dist`, `NODE_VERSION=22` + variáveis `PUBLIC_*`) e gerar o Deploy Hook para o webhook do Sanity.
**Arquivos alterados:** `.agent/PROGRESS.md`, `.agent/DIARY.md`.

### 2026-12-24 21:43
**Feito:** Criado `wrangler.jsonc` na raiz apontando `assets.directory` para `./dist` para deploy estático via Cloudflare Workers with Static Assets (`npx wrangler deploy`), sem necessidade do adapter `@astrojs/cloudflare`.
**Decisões:** 
- Seguir o padrão atual da documentação Cloudflare/Astro (`Workers with Static Assets` + `wrangler.jsonc`) para site 100% estático.
**Próximo:** Usuário commitar (`wrangler.jsonc`, `.agent/PROGRESS.md`, `.agent/DIARY.md`), dar `git push` e concluir o deploy no Cloudflare (`npm run build` + `npx wrangler deploy`).
**Arquivos alterados:** `wrangler.jsonc`, `.agent/DIARY.md`.

### 2026-12-24 22:17
**Feito:** Atualizado o e-mail de contato para `contato@wellnessthesis.com` em `src/pages/contact.astro` e `src/pages/privacy-policy.astro`.
**Decisões:** 
- Manter endereço único de contato em todas as páginas institucionais.
**Próximo:** Usuário revisar, commitar e enviar para o Git (`git push`) junto com a conferência do deploy no Cloudflare.
**Arquivos alterados:** `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `.agent/DIARY.md`.


### 2026-12-24 22:32
**Feito:** Adicionado suporte a vídeo embed do YouTube sem custo de banda no Sanity: bloco `videoEmbed` (`url` validado por regex para `watch?v=`, `youtu.be/` e `shorts/` + `caption` opcional) em `studio/schemaTypes/blockContent.ts`, `videoEmbedBlockSchema` em `src/lib/schemas.ts`, componente facade `src/components/VideoEmbed.astro` (thumbnail `i.ytimg.com/vi/ID/hqdefault.jpg` + iframe `youtube-nocookie.com/embed/ID?autoplay=1` carregado apenas no clique, 16:9 responsivo) registrado em `src/pages/post/[slug].astro`, e arquivo de rascunho `scripts/.tmp/draft-video-example.ndjson` (`drafts.example-how-video-embeds-work`, não publicado). Validados `tsc --noEmit` no `studio/` (0 erros), regex do YouTube e schema Zod em Node.
**Decisões:** 
- Usar facade com thumbnail + botão play sem `<iframe>` no load inicial para preservar performance/CWV e compatibilidade com AdSense.
- Gerar o post de exemplo como NDJSON com `_id` prefixado por `drafts.` para importação como rascunho sem publicar.
**Próximo:** Usuário rodar `npx sanity schemas deploy` e importar `draft-video-example.ndjson` em `studio/`, testar no Studio/preview e aprovar commit.
**Arquivos alterados:** `studio/schemaTypes/blockContent.ts`, `src/lib/schemas.ts`, `src/components/VideoEmbed.astro`, `src/pages/post/[slug].astro`, `scripts/.tmp/draft-video-example.ndjson`, `.agent/DIARY.md`.


### 2026-12-24 22:50
**Feito:** Aplicadas todas as correções da auditoria YMYL/autoridade médica e checklist técnico de SEO sem alterar design ou rotas:
- Home/Global (`Header.astro`, `Footer.astro`, `AffiliateDisclosure.astro`, `ProductCallout.astro`, `index.astro`): removidas referências a "Evidence-Informed", "LATEST RESEARCH", "CURATED SOLUTIONS" e "we/our"; substituídos por tom pessoal ("Personal notes on wellness, fitness & nutrition", "Latest Posts", "Products I Mention", "Gear I Use or Like", "I/my").
- Rodapé global atualizado com o aviso obrigatório em todas as páginas + disclosure inline dentro de `ProductCallout.astro`.
- `/about` (`src/pages/about.astro`): reescrito em primeira pessoa (Felipe) deixando explícito não ser profissional de saúde, mantendo o Medical Disclaimer.
- Posts (`PostLayout.astro`): adicionado aviso no topo antes do conteúdo ("Personal experience only — I'm not a medical professional and this is not medical advice.").
- `scripts/migrate-wp.mjs`: filtro automático para remover parágrafos/links de Mitolyn e `clickbank.net` presentes nos 4 posts migrados do WordPress.
- SEO técnico: criado `src/pages/sitemap.xml.ts` (200 em `/sitemap.xml` com URLs `https://wellnessthesis.com/`), atualizado `public/robots.txt` (`Sitemap: https://wellnessthesis.com/sitemap.xml`) e criado `public/_redirects` com redirects 301 dos slugs raiz do WordPress para `/post/<slug>`.
**Decisões:** 
- Manter `/sitemap.xml` como endpoint Astro dedicado além do `@astrojs/sitemap` (`sitemap-index.xml`) para garantir 200 em ambos os caminhos.
**Próximo:** Usuário validar `npm run build`, reimportar os posts limpos no Sanity (ou editar os 4 posts no Studio para remover menções a Mitolyn/dosagem), testar os endpoints no deploy `workers.dev` e aprovar o commit.
**Arquivos alterados:** `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/AffiliateDisclosure.astro`, `src/components/ProductCallout.astro`, `src/layouts/PostLayout.astro`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/privacy-policy.astro`, `src/pages/affiliate-disclosure.astro`, `src/pages/sitemap.xml.ts`, `public/robots.txt`, `public/_redirects`, `scripts/migrate-wp.mjs`, `.agent/DIARY.md`.


### 2026-12-24 22:59
**Feito:** Regenerado `scripts/.tmp/migration.ndjson` a partir de `scripts/.tmp/wp-snapshot.json` com todos os blocos contendo `mitolyn` ou `clickbank.net` removidos dos 4 posts (`hasMitolyn: false`, `doseMatch: null` em todos os 6 posts).
**Decisões:** 
- Gerar o NDJSON limpo offline a partir do snapshot local para que o usuário precise apenas rodar o `sanity dataset import`.
**Próximo:** Usuário rodar `npx sanity dataset import ../scripts/.tmp/migration.ndjson --dataset production --replace` em `studio/` para atualizar os posts na nuvem do Sanity.
**Arquivos alterados:** `scripts/.tmp/migration.ndjson`, `.agent/DIARY.md`.