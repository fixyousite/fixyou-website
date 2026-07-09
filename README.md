# FixYou — Website

Site institucional Jamstack do **FixYou**, o software de gestão de pessoas e operações humanas do **M33 Group**. Posicionamento da marca: _governança como cuidado, não como controle_.

---

## 🤖 REGRAS OBRIGATÓRIAS PARA IA (AI RULES)

> Estas regras valem para **qualquer agente de IA** (Claude, Antigravity, Copilot, etc.) que crie ou edite código neste repositório. Leia antes de tocar em qualquer arquivo.

### 1. O `DESIGN.md` é a fonte da verdade — leia primeiro
- **Sempre** leia [`DESIGN.md`](DESIGN.md) **por completo** antes de criar ou editar qualquer componente, página ou estilo. Ele define cores, tipografia, hairlines, spacing, radius, sombras e o comportamento de cada componente.
- Os tokens já estão traduzidos no bloco `@theme` de [`frontend/src/styles/index.css`](frontend/src/styles/index.css). **Não** duplique tokens no `tailwind.config.js`.

### 2. Use EXCLUSIVAMENTE os tokens do Design System
- **Proibido inventar valores** (cores, tamanhos, espaçamentos) e **proibido usar cores default do Tailwind** (`bg-red-500`, `text-gray-700`, etc.). Use os tokens: `bg-primary`, `text-accent`, `text-ink`, `bg-canvas`, `text-eyebrow`, `rounded-lg`, `px-lg`, `py-section`, `shadow-md`…
- **Tipografia:** todo título é **Playfair** → aplique `font-serif` + o token de texto (`text-h1`…`text-h4`). Corpo/UI herdam DM Sans (`font-sans`). Código usa `font-mono`.
- **Ouro = única voltagem de ação.** `text-accent`/`bg-accent` só onde há uma decisão a tomar (CTA, check, dot ativo, link em hover). Ouro **nunca decora**.
- **Regra de elevação:** a hierarquia vem da **alternância teal/branco** e de **hairlines**, não de sombras pesadas. Prefira `border-hairline` a sombra; sombras só nos níveis do DS (`shadow-sm/md/lg`).
- **Nunca remova o `focus-ring`.** O foco usa o anel dourado da marca: `focus-visible:shadow-focus-ring` (ouro a ~25%). Acessibilidade não é opcional.
- **⚠️ Largura/altura: NUNCA use `max-w-{xs,sm,md,lg,xl}` (nem `w-`/`h-`).** Os tokens de spacing do DS sombreiam a escala de container do Tailwind v4, então `max-w-md` = **12px** (não 28rem) — isso espreme texto e colapsa divisores ("red line"). Para dimensão use valor explícito (`max-w-[28rem]`, `w-[3px]`), numérico (`max-w-96`) ou nome sem colisão (`max-w-2xl`, `max-w-prose`). Os tokens nomeados seguem corretos para **padding/margin/gap** (`p-md`, `gap-lg`, `py-section`). Detalhes: [`DESIGN.md` › _Guardrails de Implementação (Tailwind v4)_](DESIGN.md#guardrails-de-implementação-tailwind-v4).

### 3. Reutilização antes de criar (anti-duplicação)
- **Antes de criar qualquer coisa**, mapeie [`frontend/src/components/ui/`](frontend/src/components/ui/) e o helper [`cn`](frontend/src/utils/cn.js). Se o primitivo já existe, **reutilize**.
- **Proibido recriar estilos utilitários "na unha"** quando já existe um token/utilitário ou um componente para isso.
- Primitivos faltantes (botão, input, card genérico…) vão **para `ui/`** e são **registrados ali antes de serem usados** em sections/pages. Componha `className` sempre via `cn()` para que overrides ganhem do default.

### 4. Pasta de agentes `.agents/` — exclusão LOCAL
- A pasta `.agents/` (Antigravity Kit / `@vudovn/ag-kit`) é mantida fora do GitHub via **`.git/info/exclude`** — **NUNCA** adicione `.agents/` ao `.gitignore` versionado (isso quebraria a indexação dos workflows e os comandos de barra `/plan`, `/debug` nas IDEs com IA).

---

## Sobre o Projeto

FixYou é o produto de gestão de pessoas e operações humanas do M33 Group. O site institucional apresenta a plataforma e seus três módulos — **CORE**, **NORTH** e **LINK** — com uma identidade de _autoridade editorial_: superfície em petróleo profundo (`#024959`) alternando seção a seção com branco, títulos em Playfair Display serifada e o ouro (`#d8a020`) como única cor de ação. **Light mode apenas.**

Arquitetura **Jamstack, agora totalmente Headless**: o front-end (React + Vite) consome conteúdo de um **CMS headless (Sanity)** já **integrado e em produção**. O **Blog** (listagem + página de artigo) é servido dinamicamente pelo Sanity via GROQ, com o corpo dos artigos em **Portable Text**.

Destaques de arquitetura:

- **Landing Page de conversão** em rota isolada [`/landing-page`](frontend/src/pages/LandingPage.jsx) — **sem o Header institucional**, com hero de vídeo, animações (**Framer Motion** via `motion/react`) e um footer focado em conversão.
- **Formulário do HubSpot** embutido no **Footer** (`#contato`), usado como canal principal de captação — os CTAs "Fale com um Especialista" / "Quero conhecer o FixYou" rolam suavemente até ele.
- **Banner de consentimento de cookies (LGPD)** global e páginas legais (**Política de Privacidade** e **Termos de Uso**) alimentadas por uma central de dados em `src/data/legal-texts.js`.

## Tecnologias

Stack **realmente instalada** neste repositório:

| Camada | Ferramenta | Versão |
|---|---|---|
| Build / dev server | [Vite](https://vite.dev) | ^8.1 |
| UI | [React](https://react.dev) + React DOM | ^19.2 |
| Estilo | [Tailwind CSS v4](https://tailwindcss.com) (config CSS-first via `@theme`) | ^4.3 |
| Plugin Tailwind | `@tailwindcss/vite` | ^4.3 |
| Roteamento | `react-router-dom` | ^7.18 |
| Animações | `motion` (Framer Motion, importado via `motion/react`) | ^12.42 |
| `<head>` / SEO | `react-helmet-async` | ^3.0 |
| Ícones | `lucide-react` | ^1.21 |
| Utilidades de classe | `clsx` + `tailwind-merge` (helper `cn`) | ^2.1 / ^3.6 |
| CMS headless | [Sanity Studio](https://www.sanity.io) (`studio/`) — integrado e em produção | ^6.4 |
| Client do CMS | `@sanity/client` | ^7.23 |
| Imagens do CMS | `@sanity/image-url` | ^2.1 |
| Portable Text | `@portabletext/react` | ^6.2 |

> Tailwind v4 é **CSS-first**: usa `@import "tailwindcss";` e o bloco `@theme` no CSS global. **Não há** `postcss.config.js` nem `autoprefixer` — o plugin `@tailwindcss/vite` resolve o prefixing.

## Estrutura de Pastas

```
/ (raiz)
├── .gitignore                # ÚNICO do projeto inteiro (regras do Sanity incluídas)
├── DESIGN.md                 # fonte da verdade do Design System
├── README.md                 # este arquivo
├── frontend/                 # aplicação React + Vite
│   ├── public/
│   ├── .env.example          # template das variáveis de ambiente (sem valores reais)
│   ├── src/
│   │   ├── assets/           # imagens, ícones, SVGs, vídeos
│   │   ├── components/
│   │   │   ├── layout/       # Navbar, Footer, RootLayout, ScrollToTop
│   │   │   ├── sections/     # blocos completos (Hero, LPHero, AppDownload…)
│   │   │   └── ui/           # primitivos: button, cookie-banner, legal, badges…
│   │   ├── data/             # textos legais (legal-texts.js), arrays
│   │   ├── lib/              # configs de terceiros → sanity.js (client + urlFor)
│   │   ├── pages/            # views: Home, Blog, BlogPost, LandingPage, legais…
│   │   ├── styles/           # index.css global + @theme (tokens do DS)
│   │   ├── utils/            # cn.js (clsx + tailwind-merge)
│   │   ├── App.jsx           # roteamento (BrowserRouter + rotas)
│   │   └── main.jsx          # entry (HelmetProvider)
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js    # mínimo — tokens vivem no @theme do CSS
│   └── vite.config.js        # plugins: react() + tailwindcss()
└── studio/                   # Sanity CMS — integrado e em produção
    ├── sanity.config.js      # projectId, dataset, plugins do Studio
    ├── sanity.cli.js         # config da CLI (usada no deploy)
    └── schemaTypes/
        ├── index.js          # registro dos schemas
        ├── post.js           # artigo do blog (Portable Text, readTime, categorias…)
        └── category.js       # categoria do blog
```

## Como Executar

O front-end roda **dentro de `frontend/`**:

```bash
cd frontend
npm install      # instala as dependências
npm run dev      # ambiente de desenvolvimento (Vite)
npm run build    # build de produção em frontend/dist/
npm run preview  # serve localmente o build de produção
```

O Sanity Studio roda **dentro de `studio/`**:

```bash
cd studio
npm install      # instala as dependências do Studio
npm run dev      # Studio local (http://localhost:3333)
npx sanity deploy  # publica o Studio hospedado
```

## Variáveis de Ambiente (`.env`) ⚠️ Segurança

O front-end lê a configuração do Sanity a partir de variáveis de ambiente do Vite (prefixo `VITE_`, expostas no client). Para rodar localmente, **copie** `frontend/.env.example` para `frontend/.env` e preencha os valores do seu projeto:

```bash
# frontend/.env  (copie de frontend/.env.example)
VITE_SANITY_PROJECT_ID="seu_id_aqui"
VITE_SANITY_DATASET="production"
VITE_SANITY_API_VERSION="2024-01-01"
```

- **NUNCA** faça commit do `.env` real — ele já está no `.gitignore` (apenas `.env.example`, com placeholders, é versionado).
- **NÃO** coloque IDs, hashes ou tokens reais neste README nem no `.env.example`; use somente placeholders como `"seu_id_aqui"`.
- `projectId` e `dataset` do Sanity são públicos por natureza (vão no bundle do client), mas mantenha o `.env.example` só com placeholders por disciplina de segurança. Qualquer credencial **secreta** futura (ex.: token de escrita) jamais deve usar o prefixo `VITE_`.

## Deploy e Hospedagem

**Front-end — [Vercel](https://vercel.com):**
- CI/CD automático: cada push para a branch **`main`** do GitHub dispara build e deploy.
- As variáveis `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET` e `VITE_SANITY_API_VERSION` precisam estar configuradas em **Vercel → Project → Settings → Environment Variables** (o `.env` local **não** vai para o deploy).

**Back-end (CMS) — Sanity Studio:**
- Publicado com `npx sanity deploy` (executado dentro de `studio/`).
- ⚠️ **CORS:** para cada novo domínio que precise ler a API (localhost, previews da Vercel, produção), é obrigatório adicioná-lo em **[sanity.io/manage](https://www.sanity.io/manage) → API → CORS origins**. Sem isso, o navegador bloqueia o fetch e o conteúdo (Blog) não carrega.

---

_Projeto do M33 Group · Fases de Arquitetura, Integração Headless CMS (Blog) e Landing Page de Conversão concluídas e em Produção._
