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

Arquitetura **Jamstack**: front-end estático (React + Vite) que, a partir da Fase 6, consome conteúdo de um **CMS headless (Sanity)**.

## Tecnologias

Stack **realmente instalada** neste repositório:

| Camada | Ferramenta | Versão |
|---|---|---|
| Build / dev server | [Vite](https://vite.dev) | ^8.1 |
| UI | [React](https://react.dev) + React DOM | ^19.2 |
| Estilo | [Tailwind CSS v4](https://tailwindcss.com) (config CSS-first via `@theme`) | ^4.3 |
| Plugin Tailwind | `@tailwindcss/vite` | ^4.3 |
| Roteamento | `react-router-dom` | ^7.18 |
| `<head>` / SEO | `react-helmet-async` | ^3.0 |
| Ícones | `lucide-react` | ^1.21 |
| Utilidades de classe | `clsx` + `tailwind-merge` (helper `cn`) | ^2.1 / ^3.6 |
| CMS (Fase 6) | Sanity — pasta `studio/` reservada (ainda **vazia**) | — |

> Tailwind v4 é **CSS-first**: usa `@import "tailwindcss";` e o bloco `@theme` no CSS global. **Não há** `postcss.config.js` nem `autoprefixer` — o plugin `@tailwindcss/vite` resolve o prefixing.

## Estrutura de Pastas

```
/ (raiz)
├── .gitignore                # ÚNICO do projeto inteiro
├── DESIGN.md                 # fonte da verdade do Design System
├── README.md                 # este arquivo
├── frontend/                 # aplicação React + Vite
│   ├── public/
│   ├── src/
│   │   ├── assets/           # imagens, ícones, SVGs
│   │   ├── components/
│   │   │   ├── layout/       # Header, Footer, wrappers
│   │   │   ├── sections/     # blocos completos de conteúdo
│   │   │   └── ui/           # primitivos: botões, inputs, cards
│   │   ├── data/             # textos legais, mocks, arrays
│   │   ├── lib/              # configs de terceiros (ex.: Sanity)
│   │   ├── pages/            # views (HomePage.jsx)
│   │   ├── styles/           # index.css global + @theme (tokens do DS)
│   │   ├── utils/            # cn.js (clsx + tailwind-merge)
│   │   ├── App.jsx           # roteamento
│   │   └── main.jsx          # entry (HelmetProvider + BrowserRouter)
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js    # mínimo — tokens vivem no @theme do CSS
│   └── vite.config.js        # plugins: react() + tailwindcss()
└── studio/                   # Sanity CMS (Fase 6) — vazio por enquanto
```

## Como Executar

Os comandos rodam **dentro de `frontend/`**:

```bash
cd frontend
npm install      # instala as dependências
npm run dev      # ambiente de desenvolvimento (Vite)
npm run build    # build de produção em frontend/dist/
npm run preview  # serve localmente o build de produção
```

---

_Projeto do M33 Group · Fase 1 (arquitetura + Design System tokenizado) concluída._
