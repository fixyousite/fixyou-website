---
version: v1.0
name: FixYou
description: >
  FixYou é o software de gestão de pessoas e operações humanas do M33 Group. O
  design system traduz governança como cuidado, não como controle: superfície em
  petróleo profundo (#024959, a cor do app icon) alternando seção a seção com
  branco, e o ouro (#d8a020) como única voltagem de ação — nunca decora, só aponta.
  Títulos em Playfair Display serifada (até no hero a 60px), contrariando a sans
  neutra padrão de SaaS para projetar autoridade editorial, com uma frase do título
  sempre destacada em ouro. DM Sans carrega corpo, navegação e botões. Assinatura
  recorrente: eyebrow dourado com prefixo ✦ e glifo de cluster molecular/DNA nos
  três módulos (CORE/NORTH/LINK). Light mode apenas.

colors:
  # Marca
  primary: "#024959"
  primary-mid: "#026873"
  primary-bright: "#0388a6"
  accent: "#d8a020"
  accent-hover: "#e0c042"
  accent-active: "#b8881a"
  accent-disabled: "#e8dcb0"
  # Superfície
  canvas: "#fcfcfc"
  surface-card: "#ffffff"
  surface-muted: "#f5f5f5"
  surface-teal: "#024959"
  surface-teal-soft: "#026873"
  # Texto
  ink: "#040404"
  body: "#424242"
  muted: "#757575"
  on-dark: "#fcfcfc"
  # Hairlines
  hairline: "#e0e0e0"
  hairline-soft: "#eeeeee"
  hairline-gold: "#d8a020"
  # Semântica
  success: "#4caf50"
  success-soft: "#e8f5e9"
  warning: "#f9a825"
  warning-soft: "#fff8e1"
  destructive: "#f44336"
  destructive-soft: "#ffebee"
  # On-Surface
  on-primary: "#fcfcfc"
  on-accent: "#040404"

typography:
  h1:
    fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif"
    fontSize: 60px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.5px
  h2:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.4px
  h3:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  h4:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0
  lead:
    fontFamily: "'DM Sans', -apple-system, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  large:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  p:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-medium:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  blockquote:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
    fontStyle: italic
  small:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  muted:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  eyebrow:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 1.4px
    textTransform: uppercase
  pilar-tag:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.9px
    textTransform: uppercase
  nav-link:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0
  button-md:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0
  button-sm:
    fontFamily: "'DM Sans', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0
  inline-code:
    fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0

rounded:
  none: 0px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 64px
  section-lg: 112px

elevation:
  none: none
  sm: "0 1px 2px rgba(4,4,4,0.06)"
  md: "0 4px 16px rgba(4,4,4,0.08)"
  lg: "0 12px 32px rgba(4,4,4,0.12)"

breakpoints:
  mobile: 375px
  tablet: 800px
  desktop: 1440px

grid:
  website-desktop:
    width: 1440px
    columns: 12
    gutter: 32px
    margin: 112px
  dashboard-desktop:
    width: 1440px
    columns: 12
    gutter: 24px
    margin: 48px
  tablet:
    width: 800px
    columns: 6
    gutter: 24px
    margin: 24px
  mobile:
    width: 375px
    columns: 4
    gutter: 16px
    margin: 16px

components:
  button-primary:
    backgroundImage: "linear-gradient(to right, {colors.accent}, #ecd073)"
    textColor: "{colors.on-accent}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 14px 24px
    height: 48px
    icon: trailing-arrow (seta reta)
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
    boxShadow: "glow com base em {colors.accent}"
    iconRotation: "-45 graus (ArrowUpRight)"
  button-primary-active:
    backgroundColor: "{colors.accent-active}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
  button-primary-disabled:
    backgroundColor: "{colors.accent-disabled}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
  button-secondary:
    backgroundColor: "rgba(216, 160, 32, 0.15) (ou {colors.accent} com 15% de opacidade)"
    textColor: "{colors.accent}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 12px 22px
    height: 48px
  button-secondary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
    boxShadow: "glow com base em {colors.accent} (mesmo do primário)"
  button-submit-full:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 16px 24px
    width: 100%
    icon: trailing-arrow
  eyebrow-label:
    textColor: "{colors.accent}"
    typography: "{typography.eyebrow}"
    prefix: "✦"
    prefixColor: "{colors.accent}"
  eyebrow-label-hover:
    textColor: "{colors.primary}"
    prefixColor: "{colors.primary}"
  pilar-tag:
    backgroundColor: transparent
    textColor: "{colors.muted}"
    borderColor: "{colors.hairline}"
    borderWidth: 1px
    typography: "{typography.pilar-tag}"
    rounded: "{rounded.full}"
    padding: 6px 14px
  pilar-tag-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.pilar-tag}"
    rounded: "{rounded.full}"
    padding: 6px 14px
  hat-v2:
    backgroundColor: transparent
    borderColor: "{colors.accent}"
    borderWidth: 1px
    textColor: "{colors.accent}"
    typography: "{typography.pilar-tag} (com tracking largo de 3.6px)"
    rounded: "{rounded.full}"
  hat-v2-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    borderColor: "{colors.accent}"
    rounded: "{rounded.full}"
  nav-bar:
    backgroundColor: "{colors.surface-teal}"
    textColor: "{colors.on-dark}"
    height: 72px
    padding: 0px 48px
  nav-link:
    textColor: "{colors.on-dark} ou {colors.ink} (conforme o fundo)"
    typography: "{typography.nav-link}"
    borderBottom: "2px transparente"
  nav-link-hover:
    textColor: "mantém a cor base"
    borderBottom: "2px sólida {colors.accent}"
  nav-link-active:
    textColor: "{colors.accent}"
    borderBottom: "2px sólida {colors.accent}"
  dropdown-menu:
    backgroundColor: "{colors.surface-card}"
    boxShadow: "{elevation.md}"
    borderColor: "{colors.hairline}"
    borderWidth: 1px
    rounded: "{rounded.md}"
    itemTextColor: "{colors.body}"
    itemHoverBackgroundColor: "{colors.surface-muted}"
    itemHoverTextColor: "{colors.accent}"
  section-tab:
    backgroundColor: "rgba(24, 71, 85, 0.5) (azul petróleo com 50% de opacidade)"
    backdropBlur: "6px"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.md}"
  section-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.md}"
  carousel-dots:
    shape: "círculos (rounded-full)"
    size: "12px"
    gap: "12px"
    inactiveColor: "{colors.muted}"
    activeColor: "{colors.accent}"
    activeShadow: "shadow-[0px_0px_12px_rgba(234,195,51,0.5)] (brilho projetado dourado)"
  link-text:
    textColor: "{colors.body}"
    typography: "{typography.small}"
  link-text-hover:
    textColor: "{colors.accent}"
    typography: "{typography.small}"
  link-text-active:
    textColor: "{colors.accent}"
    typography: "{typography.small}"
    underline: "{colors.accent}"
  module-card:
    backgroundColor: "{colors.surface-teal}"
    textColor: "{colors.on-dark} com 90% opacidade"
    titleColor: "{colors.on-dark}"
    titleTypography: "{typography.h4} (Playfair Display)"
    subtitleColor: "{colors.accent}"
    subtitleTypography: "DM Sans Bold"
    rounded: "10px"
    padding: "32px"
    elevation: "{elevation.md}"
    action: "Botão secundário (<Button variant='secondary' />)"
  value-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.body}"
    titleColor: "{colors.ink}"
    titleTypography: "{typography.large}"
    iconColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: 24px
    elevation: "{elevation.sm}"
  feature-card:
    backgroundColor: "{colors.surface-card}"
    borderLeftColor: "{colors.primary}"
    borderLeftWidth: 4px
    titleColor: "{colors.accent}"
    titleTypography: "{typography.h4} (Playfair Display)"
    bodyTypography: "{typography.small} (DM Sans)"
    rounded: "{rounded.sm} (nos cantos direitos)"
    padding: 16px 24px (pl: 28px)
  feature-card-hover:
    backgroundColor: "{colors.surface-card}"
    borderLeftColor: "{colors.accent}"
    titleColor: "{colors.primary}"
    elevation: "{elevation.md}"
  glass-card:
    backgroundColor: "rgba(18, 19, 21, 0.4) (cinza escuro translúcido)"
    backdropBlur: "8px"
    borderColor: "rgba(255, 255, 255, 0.05)"
    borderWidth: 1px
    rounded: "{rounded.md}"
    padding: 33px (ou p-8)
    eyebrowColor: "{colors.accent}"
    dividerColor: "{colors.accent}"
    textColor: "{colors.on-dark}"
  floating-badge:
    backgroundColor: "{colors.surface-teal-soft}"
    textColor: "{colors.on-dark}"
    eyebrowColor: "{colors.accent}"
    eyebrowTypography: "{typography.eyebrow}"
    bodyTypography: "{typography.small}"
    rounded: "{rounded.md}"
    padding: 20px
    elevation: "{elevation.lg}"
  contact-form-card:
    backgroundColor: "{colors.surface-teal}"
    labelColor: "{colors.accent}"
    labelTypography: "{typography.eyebrow}"
    rounded: "{rounded.lg}"
    padding: 48px
  input-underline:
    backgroundColor: transparent
    textColor: "{colors.on-dark}"
    placeholderColor: "{colors.muted}"
    borderBottomColor: "{colors.hairline}"
    borderBottomWidth: 1px
    typography: "{typography.p}"
    padding: 10px 0px
  input-bordered:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    placeholderColor: "{colors.muted}"
    borderColor: "{colors.hairline}"
    borderWidth: 1px
    typography: "{typography.p}"
    rounded: "{rounded.sm}"
    padding: 12px 14px
    height: 44px
  input-focus:
    borderColor: "{colors.accent}"
    ringColor: "{colors.accent}"
    ringWidth: 3px
    ringOpacity: 0.25
  input-error:
    borderColor: "{colors.destructive}"
    backgroundColor: "{colors.destructive-soft}"
    helperColor: "{colors.destructive}"
  input-disabled:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.muted}"
    borderColor: "{colors.hairline-soft}"
  checklist-item:
    checkColor: "{colors.primary}"
    checkBorderColor: "{colors.primary}"
    textColor: "{colors.body}"
    typography: "{typography.p}"
  checklist-item-emphasis:
    checkColor: "{colors.on-accent}"
    checkFill: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.body-medium}"
  accordion-item:
    backgroundColor: "{colors.surface-card}"
    borderColor: "{colors.hairline}"
    titleColor: "{colors.ink}"
    titleTypography: "{typography.body-medium}"
    iconColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: 16px
  accordion-item-active:
    backgroundColor: "{colors.surface-card}"
    borderColor: "{colors.accent}"
    titleColor: "{colors.ink}"
    iconColor: "{colors.accent}"
    bodyTypography: "{typography.small}"
    rounded: "{rounded.sm}"
  comparison-table:
    backgroundColor: "{colors.surface-card}"
    headerColor: "{colors.muted}"
    headerTypography: "{typography.eyebrow}"
    rowColor: "{colors.body}"
    rowTypography: "{typography.small}"
    checkColor: "{colors.accent}"
    borderColor: "{colors.hairline-soft}"
    rounded: "{rounded.sm}"
  carousel-dots:
    dotColor: "{colors.muted}"
    dotActiveColor: "{colors.accent}"
    size: 8px
    gap: 8px
  divider:
    color: "{colors.hairline-gold}"
    width: 48px
    height: 3px
  accordion-item:
    borderWidth: 0.5px
    borderRadius: "10px"
    padding: "10px 15px"
    backgroundColor: transparent
    # Fechado (Default)
    borderColor: "{colors.primary}"
    textColor: "{colors.primary}"
    # Hover & Aberto (Active)
    hoverBorderColor: "{colors.accent}"
    hoverTextColor: "{colors.accent}"
    activeBorderColor: "{colors.accent}"
    activeTextColor: "{colors.accent}"
    # Conteúdo (Body)
    bodyTextColor: "{colors.body}"
    bodyTypography: "{typography.body} (sans-serif neutro)"
    gap: "6px"
  table-check:
    shape: "círculo (rounded-full)"
    size: "24px"
    iconSize: "12px"
    variants:
      success:
        backgroundColor: "{colors.success-soft}"
        iconColor: "{colors.success}"
      info:
        backgroundColor: "rgba(3, 136, 166, 0.1) (primary-bright translúcido)"
        iconColor: "{colors.primary-bright}"
      accent:
        backgroundColor: "rgba(216, 160, 32, 0.1) (accent translúcido)"
        iconColor: "{colors.accent}"
  table-row:
    layout: "grid grid-cols-[1fr_76px_76px_76px]"
    borderBottom: "1px sólida {colors.hairline} com 30% opacidade"
    col1:
      align: left
      typography: "{typography.body} (DM Sans)"
      color: "{colors.ink} com 75% opacidade"
    col2:
      width: 76px
      backgroundColor: "rgba(4, 52, 44, 0.02) (CORE)"
      borderLeft: "1px sólida {colors.hairline} com 30% opacidade"
    col3:
      width: 76px
      backgroundColor: "rgba(12, 26, 46, 0.02) (NORTH)"
      borderLeft: "1px sólida {colors.hairline} com 30% opacidade"
    col4:
      width: 76px
      backgroundColor: "rgba(26, 10, 4, 0.02) (LINK)"
      borderLeft: "1px sólida {colors.hairline} com 30% opacidade"
  checklist-item:
    layout: "flex items-center gap-4"
    normal:
      circle:
        size: "20px"
        border: "1px sólida {colors.accent} com 30% opacidade"
        backgroundColor: "rgba(202, 166, 24, 0.1) (accent translúcido)"
        iconColor: "{colors.accent}"
      textColor: "{colors.body}"
      typography: "{typography.body} (DM Sans, font-normal)"
    hover:
      circle:
        border: "none (degradê preenche)"
        backgroundColor: "bg-gradient-to-r de {colors.accent} a #eacc55"
        iconColor: "{colors.on-accent} (branco/fefefe)"
      textColor: "{colors.ink}"
      typography: "{typography.body} (DM Sans, font-semibold)"
  value-card:
    layout: "flex flex-col bg-surface-card rounded-[15px] shadow-sm p-6 pb-8 gap-8 items-start hover:shadow-md transition-all duration-300"
    badge:
      size: "48px x 48px"
      backgroundColor: "{colors.primary}"
      textColor: "{colors.accent}"
      typography: "font-bold text-xl"
      rounded: "rounded-lg"
    title:
      typography: "DM Sans, 20px, font-semibold"
      textColor: "{colors.primary}"
    description:
      typography: "DM Sans, 14px/16px, leading-relaxed"
      textColor: "{colors.body}"
  app-store-badges:
    layout: "inline-flex items-center justify-center h-10 w-auto rounded-lg bg-[#000000] border border-white/10"
    variants:
      apple:
        icon: "Logo Apple em branco"
        texts: "Download on the (9px font-sans regular) e App Store (15px font-sans semibold)"
        dimensions: "120px x 40px"
      google:
        icon: "Logo Play Store original"
        texts: "GET IT ON (8px font-sans regular) e Google Play (15px font-sans semibold)"
        dimensions: "135px x 40px"
    interaction:
      hover: "scale-105 e opacity-90 com transição suave"
  input-underline:
    layout: "flex flex-col gap-2 relative w-full"
    normal:
      backgroundColor: "transparent"
      borderBottom: "2px sólida {colors.accent} com 30% opacidade"
      label:
        typography: "DM Sans, 12px, font-medium, uppercase, tracking-[1.2px]"
        textColor: "{colors.accent}"
      inputText:
        typography: "DM Sans, 18px, font-normal"
        textColor: "{colors.on-dark} (branco/fcfcfc com 95% opacidade)"
      placeholder:
        textColor: "rgba(255,255,255,0.4)"
    focus:
      borderBottom: "2px sólida {colors.accent}"
    error:
      borderBottom: "2px sólida {colors.destructive}"
      labelColor: "{colors.destructive}"
  contact-form-card:
    layout: "grid de 2 colunas responsivas, textarea na largura total, botão primário na base"
    feedback:
      success: "Substitui o form por um check dourado e mensagem agradecendo o contato"
  status-chip-success:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success}"
    typography: "{typography.small}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  status-chip-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.small}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  status-chip-destructive:
    backgroundColor: "{colors.destructive-soft}"
    textColor: "{colors.destructive}"
    typography: "{typography.small}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  sidebar-nav:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.body}"
    activeColor: "{colors.primary}"
    activeIndicator: "{colors.accent}"
    typography: "{typography.small}"
    borderColor: "{colors.hairline-soft}"
---

# FixYou — Design System

## Overview

FixYou é o software de gestão de pessoas e operações humanas do M33 Group, e este design system traduz um posicionamento específico: **governança como cuidado, não como controle**. A superfície da marca é o petróleo profundo `{colors.primary}` — exatamente a cor do app icon — que domina heros, formulários e rodapé e se alterna seção a seção com branco. Essa alternância não é estética gratuita: o teal marca o território "institucional" (quem somos, valores, fale conosco) e o branco marca o território de "demonstração de produto" (módulos, dashboards, prints da plataforma). O leitor aprende esse ritmo sem perceber.

Sobre essa base, o ouro `{colors.accent}` é a **única voltagem de ação**. Ele nunca decora: aparece só onde existe uma decisão a tomar — todo CTA, todo check que confirma, todo dot ativo de carrossel, todo link em hover. Essa disciplina é o que mantém a interface legível mesmo com tanto teal escuro; o olho sabe que ouro significa "aqui você age".

A decisão tipográfica mais distintiva contraria a convenção de SaaS B2B: **os títulos são em Playfair Display serifada**, peso 700, até no hero a 60px. Onde a maioria dos concorrentes de RHtech usaria uma sans neutra e segura, o FixYou projeta autoridade editorial — a marca quer soar como um conselho, não como um painel. A técnica que sela essa voz é destacar **uma única frase do título em ouro**: *"A Governança aplicada onde importa: <span style="color:#d8a020">Gestão de Pessoas</span>"*, *"Três módulos. Uma plataforma. <span style="color:#d8a020">Operação completa.</span>"*. DM Sans carrega todo o resto — corpo, navegação, botões, eyebrows — porque a serifa precisa de uma sans neutra ao lado para não virar peso morto.

A assinatura visual recorrente tem dois elementos. O primeiro é o **eyebrow com prefixo ✦** (a mesma estrela do logo), em caixa alta dourada e espaçada, anunciando cada seção como um capítulo: "✦ MÓDULOS", "✦ O DNA", "✦ O NORTE". O segundo é o **glifo de cluster molecular / hélice de DNA** que batiza os três módulos (CORE, NORTH, LINK) como organismos de um mesmo sistema, reforçando a narrativa de que o produto é um corpo integrado, não uma colcha de features.

Escopo deste documento: **light mode apenas**.

## Colors

A paleta é deliberadamente enxuta. Em vez de carregar as rampas completas de Material Design que apareciam no export original do Figma, este documento mantém só o que tem uso real nas telas — os teals de marca, o ouro de ação, os neutros de texto e três cores semânticas de status.

**Marca.** `{colors.primary}` (`#024959`) é o petróleo profundo — a superfície institucional. `{colors.primary-mid}` (`#026873`) e `{colors.primary-bright}` (`#0388a6`) dão variação para selos flutuantes e detalhes que precisam respirar do fundo principal. O ouro tem três degraus de interação: `{colors.accent}` (`#d8a020`, o ouro do logo) é o estado base de todo elemento acionável; `{colors.accent-hover}` (`#e0c042`, mais claro) é o hover; `{colors.accent-active}` (`#b8881a`) é o pressed. `{colors.accent-disabled}` é o ouro dessaturado para botões inativos.

**Superfície.** `{colors.canvas}` (`#fcfcfc`) é o branco quente do fundo geral; `{colors.surface-card}` (`#ffffff`) é o branco puro de cards sobre o canvas; `{colors.surface-muted}` (`#f5f5f5`) é o cinza de campos desabilitados e zebras de tabela; `{colors.surface-teal}` e `{colors.surface-teal-soft}` são as superfícies escuras.

**Texto.** `{colors.ink}` (`#040404`) para títulos sobre branco, `{colors.body}` (`#424242`) para corpo, `{colors.muted}` (`#757575`) para legendas e placeholders, `{colors.on-dark}` (`#fcfcfc`) para qualquer texto sobre teal.

**Hairlines.** `{colors.hairline}` e `{colors.hairline-soft}` para bordas e divisores neutros; `{colors.hairline-gold}` é o caso especial — a borda-esquerda dourada de cards de destaque e o divisor curto (componente `divider`).

**Semântica.** Só três pares, todos vindos dos chips de status da demo do app (presença, pendências): `{colors.success}` / `{colors.success-soft}`, `{colors.warning}` / `{colors.warning-soft}`, `{colors.destructive}` / `{colors.destructive-soft}`. O `{colors.destructive}` também serve aos estados de erro de formulário.

**On-Surface.** `{colors.on-primary}` é o texto branco sobre teal; `{colors.on-accent}` (`#040404`) é o texto escuro sobre ouro — o ouro é claro o bastante para exigir tinta preta, nunca branca, em cima dele.

## Typography

Duas famílias, ambas do Google Fonts (sem necessidade de substituição): **Playfair Display** (serifada) e **DM Sans** (sans-serif).

**Playfair Display** é a fonte de toda hierarquia de título — `{typography.h1}` a `{typography.h4}` — além do `{typography.blockquote}` em itálico. A regra é simples e sem exceção: **se é um título, é Playfair**. O `{typography.h1}` a 60px / peso 700 é o hero; em mobile ele recua para ~40px (ver Responsive Behavior). Os pesos altos da serifada em tamanhos grandes são o que entrega a "autoridade editorial" do pitch — é uma escolha que só funciona porque o resto da interface é sóbrio.

**DM Sans** carrega tudo que não é título: `{typography.lead}` (parágrafo de abertura sob o hero), `{typography.p}` e `{typography.body-medium}` (corpo), `{typography.large}`, `{typography.small}` e `{typography.muted}` (legendas). Os tokens de interface também são DM Sans: `{typography.nav-link}`, `{typography.button-md}`, `{typography.button-sm}`.

Dois tokens carregam a assinatura da marca. `{typography.eyebrow}` (12px / 600 / caixa alta / `letterSpacing 1.4px`) é o rótulo de seção que recebe o prefixo ✦. `{typography.pilar-tag}` (11px / 700 / caixa alta) é a pílula menor usada em "PILAR 01 / PILAR 02". `{typography.inline-code}` existe só para eventuais trechos técnicos em documentação de produto.

## Layout

O sistema de grid vem do Grid System v3.0 e é **responsivo de verdade** — quatro configurações reais, não uma inferência. Todas partem de 12, 6 ou 4 colunas conforme o dispositivo:

- **Website desktop** (`{grid.website-desktop}`): 1440px, 12 colunas, gutter 32px, margem lateral generosa de 112px. É o grid das páginas institucionais — a margem larga é o que dá o ar "premium" das seções de marketing.
- **Dashboard desktop** (`{grid.dashboard-desktop}`): 1440px, 12 colunas, gutter 24px, margem 48px. Mais apertado, porque a área útil do app precisa de espaço para tabelas e sidebar.
- **Tablet** (`{grid.tablet}`): 800px, 6 colunas, gutter 24px, margem 24px.
- **Mobile** (`{grid.mobile}`): 375px, 4 colunas, gutter 16px, margem 16px.

O espaçamento segue a escala `{spacing}` em base 8 (o grid foi desenhado para grids de 4 ou 8 pontos). Use `{spacing.section}` (64px) como respiro vertical padrão entre blocos e `{spacing.section-lg}` (112px) quando a seção precisa de pausa maior, espelhando a margem do grid de website. Raios: a maioria dos cards usa `{rounded.lg}` (16px); botões e inputs usam `{rounded.sm}` (8px); pílulas e dots usam `{rounded.full}`.

## Elevation

A elevação é discreta — a hierarquia vem mais da alternância teal/branco do que de sombra. Três níveis: `{elevation.sm}` para cards de valor sobre branco (ÉGIDE), `{elevation.md}` para cards de módulo e feature-cards em hover, e `{elevation.lg}` reservado para os elementos que "flutuam" sobre imagem de hero — os `floating-badge` (selos) e os mockups de telefone. Cards sobre fundo teal geralmente são planos ou usam só `{elevation.sm}`, porque sombra escura sobre teal escuro não rende.

## Guardrails de Implementação (Tailwind v4)

> **Regra de arquitetura do Design System — NÃO é preferência, é restrição técnica.** Vale para todo componente, seção e página. Lê-la é pré-requisito para construir qualquer interface neste projeto.

Os tokens de **spacing nomeado** do DS (`--spacing-xxs/xs/sm/md/base/lg/xl/xxl/section/section-lg`, definidos no `@theme` de `frontend/src/styles/index.css`) **sombreiam** a escala de container do Tailwind v4. Consequência: utilitários de **largura/altura** que compartilham esses nomes resolvem para o valor pequeno de spacing, **não** para um tamanho de container.

| Utilitário | Resolve para | Valor real (ERRADO p/ largura) |
|---|---|---|
| `max-w-xs` · `w-xs` · `h-xs` | `--spacing-xs` | **4px** |
| `max-w-sm` · `w-sm` · `h-sm` | `--spacing-sm` | **8px** |
| `max-w-md` · `w-md` · `h-md` | `--spacing-md` | **12px** |
| `max-w-lg` · `w-lg` · `h-lg` | `--spacing-lg` | **24px** |
| `max-w-xl` · `w-xl` · `h-xl` | `--spacing-xl` | **32px** |

É **exatamente isto** que espreme parágrafos (o texto quebra uma palavra por linha) e colapsa barras/divisores (a "red line" / componente `divider`): a largura cai para 4–32px em vez do tamanho pretendido.

**O spacing nomeado está CORRETO e é proposital** — o problema existe *só* quando esses nomes são usados como dimensão. Portanto:

- **Padding / margin / gap** → use os tokens do DS à vontade: `p-md`, `px-lg`, `gap-sm`, `py-section`, `m-base`. ✅
- **Largura / altura** (`max-w`, `w`, `min-w`, `h`, `min-h`, `basis`, `size`) → **NUNCA** use `…-{xs,sm,md,lg,xl}`. Em vez disso:
  - valor explícito: `max-w-[28rem]`, `w-[3px]`, `h-[2px]`, `max-w-[65ch]`; ✅
  - escala numérica (não colide): `max-w-96`, `w-72`, `h-12`; ✅
  - nomes de container que não colidem: `max-w-2xl`, `max-w-3xl`, `max-w-prose`. ✅
  - ❌ `max-w-md` (= 12px) → ✅ `max-w-[28rem]`

Regra mnemônica: **token nomeado = espaço entre as coisas; largura das coisas = valor explícito / numérico.**

## Components

**button-primary** — O CTA principal: fundo ouro `{colors.accent}`, texto escuro `{colors.on-accent}`, seta no fim. É o botão de "Fale com um Especialista". Hover clareia para `{colors.accent-hover}`, pressed escurece para `{colors.accent-active}`, disabled usa `{colors.accent-disabled}`. Existe também o **button-submit-full**, a mesma fórmula em largura total para o rodapé do formulário ("Quero conhecer a FixYou →").

**button-secondary** — Ação secundária em outline: borda e texto em ouro sobre fundo transparente, vira **fundo ouro preenchido no hover**. Usado para "Veja Demo Interativa", sempre ao lado do primário.

**eyebrow-label** — O rótulo de seção mais característico da marca: caixa alta dourada com `{typography.eyebrow}` e o prefixo ✦. Aparece acima de praticamente todo título de seção ("✦ MÓDULOS", "✦ O DNA"). Quando há uma ordem de pilares, usa-se o **pilar-tag** / **pilar-tag-active** — a pílula "PILAR 01" que, ativa, ganha fundo ouro.

**nav-bar** + **nav-link** — Barra superior sobre teal `{colors.surface-teal}`, links em branco; o link ativo vira ouro com sublinhado dourado. O CTA "Contato" na nav usa o estilo do button-primary em escala menor.

**link-text** — Link de texto inline com três estados: base em `{colors.body}`, hover em ouro, ativo em ouro com sublinhado.

**module-card** — O card dos três módulos (CORE/NORTH/LINK). Um **template único com prop `variant`**, não três componentes. Fundo teal, glifo de DNA em ouro no topo, título serifado `{typography.h4}`, descrição curta e pílula "Saiba mais". A variante só troca nome, glifo e a lista de bullets.

**value-card** — Card dos valores do Projeto ÉGIDE (Ética, Governança, Inovação, Desenvolvimento Humano, Eficiência e Excelência): branco, ícone em teal `{colors.primary}`, título e descrição de uma linha. Mais leve que o module-card porque é informativo, não acionável.

**feature-card** — Card de destaque com **borda-esquerda dourada** de 3px (os "Diferenciais que definem o Padrão FixYou" e os blocos de Missão/Visão/Valores). Em hover ganha `{elevation.md}`.

**floating-badge** — O "selo" que flutua sobre imagens de hero, com eyebrow ✦ dourado e texto curto. Usa `{elevation.lg}` para descolar da foto. É um recurso de composição, não de conteúdo estrutural.

**contact-form-card** — O card de "Fale com um Especialista": fundo teal, labels em ouro caixa alta, inputs de linha (underline) e submit ouro full-width. Vive no rodapé de todas as páginas.

**Formulário (inputs e estados).** Dois tipos de campo conforme o contexto: **input-underline** (linha inferior, sobre o card teal escuro) e **input-bordered** (caixa com borda, usado no dashboard branco). Os três estados de interação seguem a convenção shadcn adaptada à marca:
- **input-focus** — anel de foco em ouro `{colors.accent}` (ring 3px, opacidade ~25%) + borda dourada. O foco usa a cor de ação da marca, não o azul padrão do sistema.
- **input-error** — borda e texto auxiliar em `{colors.destructive}`, fundo `{colors.destructive-soft}`.
- **input-disabled** — fundo `{colors.surface-muted}`, texto `{colors.muted}`, borda `{colors.hairline-soft}`.

**checklist-item** — Item de lista com check customizado. Estado base usa contorno teal `{colors.primary}`; o estado de ênfase preenche o check em ouro `{colors.accent}` e engrossa o texto para `{typography.body-medium}` — usado para puxar o olho para o benefício principal de uma lista.

**accordion-item** — Recolhido com ícone neutro; expandido (active) ganha borda e ícone dourados e revela o corpo em `{typography.small}`. É o componente "Instituição / Profissionais" da demo.

**comparison-table** — A tabela "Clique e compare os módulos": cabeçalhos em eyebrow `{colors.muted}`, linhas em `{typography.small}`, e os checks de disponibilidade em ouro `{colors.accent}`.

**carousel-dots** — Paginação de carrossel sobre fundo escuro: dots `{colors.muted}` com o ativo em ouro.

**divider** — O divisor-assinatura: uma barra curta de 48px × 3px em `{colors.hairline-gold}`. Não é uma linha full-width; é um acento.

**status-chip** — Três variantes (success / warning / destructive) com fundo soft e texto na cor cheia, em pílula `{rounded.full}`. Vêm dos estados de presença e pendência do dashboard.

**sidebar-nav** — Navegação lateral do dashboard (Home, Profissionais, Instituição, Plano Operativo, Escala...): branco, item ativo em `{colors.primary}` com indicador dourado `{colors.accent}`.

**app-store-badges** — Os selos oficiais Google Play e App Store (assets prontos, pretos), usados no bloco "Tenha gestão eficiente na palma da sua mão".

## Responsive Behavior

Os breakpoints abaixo são **validados** (vêm do Grid System v3.0), com uma exceção marcada.

| Breakpoint | Largura ref. | Colunas | Gutter / Margem | Notas |
|---|---|---|---|---|
| Mobile | 375px | 4 | 16px / 16px | H1 recua para ~40px; nav vira menu hambúrguer; cards empilham 1 coluna; o par primary+secondary de botões vira vertical full-width |
| Tablet | 800px | 6 | 24px / 24px | Grids de 3 cards passam a 2 colunas; sidebar do dashboard pode colapsar em ícones |
| Desktop (website) | 1440px | 12 | 32px / 112px | Layout completo, margem larga das páginas institucionais |
| Desktop (dashboard) | 1440px | 12 | 24px / 48px | Área de app, margem menor para acomodar sidebar + tabelas |
| Wide | >1440px | 12 | — | **Inferência:** conteúdo travado em container de 1440px centralizado, fundo se estende. Não validado em Figma |

Escala de tipografia em mobile (inferida do doc de fontes): H1 60→40px, H2 48→32px, demais títulos um degrau abaixo; corpo permanece em 16px. As telas mobile específicas não foram desenhadas — o comportamento acima parte do grid responsivo + convenções Tailwind/shadcn.

## Known Gaps

1. **Telas mobile não desenhadas.** Existe grid responsivo validado (375/800/1440), mas não há frames de tela mobile no Figma. A degradação de cada componente para mobile é inferência baseada no grid + padrões shadcn; revisar no Antigravity ao montar a biblioteca.
2. **Breakpoint Wide (>1440px) é inferência.** A regra de container travado em 1440px centralizado não foi validada em Figma.
3. **Ouro com dois tons na fonte original.** O ouro do logo (`#d8a020`) e o ouro renderizado nos botões das telas (`~#e0c042`) divergiam; este documento consolidou `#d8a020` como base e `#e0c042` como hover. Se a marca tiver um valor oficial único, ajustar `{colors.accent}` e `{colors.accent-hover}`.
4. **Terracota e rampas Material removidas.** O `#8c4c3e` (Secondary-800) e as escalas completas de Material Design do export original foram cortados por não terem uso observável. Se surgirem em telas futuras, reintroduzir como grupo próprio.
5. **Estados de formulário padronizados, não desenhados originalmente.** Focus / error / disabled foram derivados da convenção shadcn adaptada à marca (decisão aprovada), não extraídos de frames existentes. Validar visualmente na primeira implementação real do formulário.
6. **Glifos dos módulos (DNA/cluster) como assets.** Os ícones de cluster molecular de CORE/NORTH/LINK são ilustrações específicas; precisam ser exportados como SVG individuais — não há um sistema de ícones genérico documentado para o resto da interface (o dashboard usa ícones de linha que ainda não foram catalogados).
7. **Dark mode fora de escopo.** Decidido para esta versão. Se entrar depois, exigirá um segundo conjunto de tokens de superfície e texto (o teal já é escuro, então dark mode real precisaria repensar o contraste do ouro).
