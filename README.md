# blog-tec

Blog técnico pessoal de [Anniely Mariah](https://annielymariah.github.io/blog-tec/), feito com [Docusaurus](https://docusaurus.io/) 3.

- Idioma padrão: `pt-BR`
- O blog é a home (`routeBasePath: '/'`)
- Sem docs — só blog, páginas e tema customizado

## Requisitos

- Node.js **≥ 20**
- npm (ou outro gerenciador compatível)

## Scripts

```bash
npm install          # dependências
npm run start        # desenvolvimento local (hot reload)
npm run build        # build estático em build/
npm run serve        # servir o build localmente
npm run typecheck    # checagem TypeScript
npm run clear        # limpar cache do Docusaurus
```

## Deploy (GitHub Pages)

Push em `main` (ou rodar o workflow manualmente) publica o site via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. Remova qualquer Custom domain se não for usar
3. Após o workflow verde: [annielymariah.github.io/blog-tec](https://annielymariah.github.io/blog-tec/)

## Desenvolvimento local

```bash
npm install
npm run start
```

Abre o site em `http://localhost:3000`. Alterações em componentes, CSS e posts costumam refletir ao vivo; mudanças em `i18n/` ou na config às vezes pedem reinício do servidor.

## Como criar um post

1. Crie um arquivo em `blog/` no formato `YYYY-MM-DD-slug.mdx`, ou uma pasta `YYYY-MM-DD-slug/index.mdx` se houver imagens.
2. Use front matter mínimo:

```md
---
slug: meu-post
title: Título do post
authors: [anniely]
tags: [web, ferramentas]
emphasis: false
---

Conteúdo em Markdown/MDX…
```

| Campo | Uso |
|-------|-----|
| `authors` | Chaves de [`blog/authors.yml`](blog/authors.yml) |
| `tags` | Chaves de [`blog/tags.yml`](blog/tags.yml) (ou tags inline) |
| `emphasis: true` | Coloca o post na seção **Destaques** da home |
| `emphasis: false` / omitido | Aparece em **Últimas publicações** |

Autores e tags pré-definidos ficam em:

- [`blog/authors.yml`](blog/authors.yml)
- [`blog/tags.yml`](blog/tags.yml)

## Estrutura relevante

```
blog/                      # posts, authors.yml, tags.yml
i18n/pt-BR/                # traduções do tema
src/
  components/
    blog/                  # seções da home (destaques, tags, publicações)
    PixelBlast/            # efeito Three.js
    PixelBlastPage/        # canvas + estilos do fundo
    NavbarSearch/          # busca da navbar
  css/                     # tokens, Infima bridge, chrome (navbar/footer)
  pages/sobre.tsx          # página Sobre → rota /sobre
  theme/                   # swizzles (BlogListPage, Root, sidebar, …)
static/img/                # favicon e assets estáticos
docusaurus.config.ts       # config do site
```

Convenção: **código** (componentes, pastas, CSS modules) em inglês; **UI e conteúdo** em português. A rota `/sobre` permanece em português de propósito.

O fundo PixelBlast é montado uma vez em [`src/theme/Root.tsx`](src/theme/Root.tsx).

