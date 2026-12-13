# IGGOW — Site v1

Site da IGGOW (Product & Digital Design Studio), construído a partir do Figma "IGGOW — Site v1".
Next.js 16 (App Router) + Sanity CMS, em inglês e português, pronto para a Vercel.

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # opcional: sem variáveis o site usa o conteúdo padrão
npm run dev                  # http://localhost:3000
```

## Páginas e URLs

| Página | EN | PT |
| :--- | :--- | :--- |
| Home | `/` | `/pt` |
| Work | `/work` | `/pt/projetos` |
| Case study | `/work/<slug>` | `/pt/projetos/<slug>` |
| About | `/about` | `/pt/sobre` |
| Contact | `/contact` | `/pt/contacto` |
| CMS | `/studio` | |

Internamente todas as páginas ficam em `app/[lang]/…`; `next.config.ts` reescreve as URLs públicas.

## Onde fica cada coisa

- `app/globals.css`: todo o sistema visual. Cada medida é o valor do Figma no frame de 1440 px e escala proporcionalmente abaixo disso.
- `lib/dictionary.ts`: textos da interface em EN e PT, transcritos do Figma.
- `lib/content.ts`: busca no Sanity, com conteúdo padrão quando o CMS não está configurado.
- `sanity/schemas.ts`: modelos do CMS (Project, Site settings).
- `app/api/contact/route.ts`: envio do formulário de contato por e-mail (Resend).

## Imagens dos projetos (Figma)

Exporte as quatro capas da Home do Figma (Arcture, Ouro, VIA, ONE; 562 × 561, exportar em 2x) para:

```
public/work/arcture.jpg
public/work/ouro.jpg
public/work/via.jpg
public/work/one.jpg
```

Elas aparecem automaticamente no próximo build. Depois que os projetos forem cadastrados no Sanity, as capas passam a vir do CMS.

## Sanity CMS

1. Crie o projeto: `npx sanity@latest init --bare` (ou em sanity.io/manage). Anote o Project ID.
2. Defina `NEXT_PUBLIC_SANITY_PROJECT_ID` e `NEXT_PUBLIC_SANITY_DATASET` em `.env.local` e na Vercel.
3. Em sanity.io/manage › API › CORS origins, adicione `http://localhost:3000` e o domínio de produção, com "Allow credentials".
4. Acesse `/studio`, preencha **Site settings** e cadastre os **Projects** (cada campo tem versão EN e PT).

Enquanto não houver projetos no Sanity, o site mostra os quatro projetos do Figma com o texto de template.
O conteúdo publicado aparece no site em até 60 segundos.

## Formulário de contato

Crie uma conta na Resend, verifique o domínio iggow.com e defina `RESEND_API_KEY`, `CONTACT_FROM` e `CONTACT_TO`.
Sem a chave, o formulário mostra uma mensagem com o e-mail direto (hello@iggow.com).

## Deploy na Vercel

1. Suba o repositório no GitHub e importe em vercel.com/new (o framework Next.js é detectado sozinho).
2. Cadastre as variáveis de `.env.example` em Settings › Environment Variables.
3. Conecte o domínio iggow.com em Settings › Domains e defina `NEXT_PUBLIC_SITE_URL=https://iggow.com`.

## SEO técnico incluído

Título e descrição por página e idioma, canonical, hreflang (en / pt-BR / x-default), `sitemap.xml` com alternates,
`robots.txt`, Open Graph com imagem gerada, JSON-LD Organization, favicon com o monograma "G" e `lang` correto no HTML.
