import { useState } from 'react'
import {
  Check,
  Copy,
  Layers,
  Component,
  Search,
  ExternalLink,
  FileCode,
  Eye,
  Info,
  ArrowRight,
  Building2,
  Users,
} from 'lucide-react'
import { cn } from '../utils/cn'
import { Button } from '../components/ui/button'
import { TextLink } from '../components/ui/text-link'
import { DropdownLink } from '../components/ui/dropdown-link'
import { SectionTab } from '../components/ui/section-tab'
import { Hat } from '../components/ui/hat'
import { GlassCard } from '../components/ui/glass-card'
import { FeatureCard } from '../components/ui/feature-card'
import { CarouselDots } from '../components/ui/carousel-dots'
import { EyebrowLabel } from '../components/ui/eyebrow-label'
import { Divider } from '../components/ui/divider'
import { AccordionItem } from '../components/ui/accordion'
import { TableCheck } from '../components/ui/table-check'
import { TableRow } from '../components/ui/table-row'
import { ModuleCard } from '../components/ui/module-card'
import { ChecklistItem } from '../components/ui/checklist-item'
import { ValueCard } from '../components/ui/value-card'
import { AppStoreBadge } from '../components/ui/app-store-badge'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { ContactForm } from '../components/ui/contact-form'

// Módulos screenshots/mockups
import coreScreenshot from '../assets/Screenshot 2026-06-17 at 15.37.01 1 1.png'
import northScreenshot from '../assets/Screenshot 2026-06-17 at 15.37.01 1 3.png'
import linkScreenshot from '../assets/Screenshot 2026-06-17 at 15.37.01 1 5.png'

/**
 * ComponentLibrary — Sandbox/Storybook interno ("Biblioteca de Componentes").
 *
 * Ferramenta INTERNA: a estrutura visual (sidebar w-72, cantos retos `rounded-none`,
 * `font-sans`/`font-mono`) é proposital e deve ser preservada — só as CORES usam os
 * tokens do Design System do FixYou (ver @theme em styles/index.css). Nada de hex
 * hardcoded nem cores default do Tailwind.
 *
 * Fase 2: os helpers CodeBlock e LibraryComponentItem são a infraestrutura para as
 * próximas injeções de primitivos — cada categoria recebe seus componentes aqui
 * conforme a Fase 2 avança. Por enquanto, todas exibem um empty state.
 */

const navItems = [
  { id: 'Buttons', label: 'Buttons', icon: Component },
  { id: 'Navigation', label: 'Navigation', icon: Layers },
  { id: 'Eyebrow & Lists', label: 'Eyebrow & Lists', icon: FileCode },
  { id: 'Cards', label: 'Cards', icon: Eye },
  { id: 'Data Display', label: 'Data Display', icon: Layers },
  { id: 'Forms', label: 'Forms', icon: Info },
]

/* Bloco de código com botão "copiar". Fundo escuro do DS (surface-teal). */
function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="overflow-hidden rounded-none border border-hairline/20 bg-surface-teal">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-wider text-on-dark/70">
          jsx
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 font-mono text-xs text-on-dark/70 transition hover:text-on-dark"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-success" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4">
        <code className="font-mono text-sm leading-relaxed text-on-dark/70">
          {code}
        </code>
      </pre>
    </div>
  )
}

/* Item da biblioteca: título + descrição + área de preview + código. */
function LibraryComponentItem({ title, description, code, children }) {
  return (
    <article className="rounded-none border border-hairline/30 bg-canvas">
      <header className="border-b border-hairline/30 px-6 py-4">
        <h3 className="font-sans text-lg font-bold text-ink">{title}</h3>
        {description ? (
          <p className="mt-1 font-sans text-sm text-muted">{description}</p>
        ) : null}
      </header>
      <div className="flex min-h-[120px] items-center justify-center bg-surface-muted/50 p-10">
        {children}
      </div>
      {code ? (
        <div className="p-4">
          <CodeBlock code={code} />
        </div>
      ) : null}
    </article>
  )
}

/* ---- Conteúdo por categoria do sidebar ----
   Fase 2: ainda sem primitivos cadastrados. Todas as categorias exibem o mesmo
   empty state; os componentes serão injetados aqui (via LibraryComponentItem)
   conforme forem construídos. */
function CategoryContent({ category }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-10 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-none border border-hairline/30 bg-surface-muted/50">
        <Component className="h-7 w-7 text-muted" />
      </div>
      <p className="mt-6 font-sans text-base font-semibold text-ink">
        Nenhum componente cadastrado nesta categoria ainda.
      </p>
      {/* max-w explícito: nomes md/sm/lg/xl colidem com os tokens --spacing-* do DS. */}
      <p className="mt-2 max-w-[28rem] font-sans text-sm text-muted">
        Os primitivos de <span className="font-semibold text-body">{category}</span> serão
        injetados aqui conforme a Fase 2 avança.
      </p>
    </div>
  )
}

export function ComponentLibrary() {
  const [activeCategory, setActiveCategory] = useState(navItems[0].id)
  const [query, setQuery] = useState('')
  const [carouselActiveIndex, setCarouselActiveIndex] = useState(0)
  const [openAccordion, setOpenAccordion] = useState('instituicao')

  const filteredNav = navItems.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="flex min-h-screen bg-canvas font-sans text-ink">
      {/* ---- Sidebar ---- */}
      <aside className="flex w-72 shrink-0 flex-col border-r border-hairline/30 bg-surface-muted/40">
        {/* Header da sidebar (rebranding) */}
        <div className="flex items-center gap-3 border-b border-hairline/30 px-6 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-none bg-primary text-on-primary">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <p className="font-sans text-sm font-bold leading-tight text-ink">
              FixYou
            </p>
            <p className="font-sans text-xs text-muted">Design System Library</p>
          </div>
        </div>

        {/* Busca / filtro */}
        <div className="px-4 py-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar componente..."
              className="w-full rounded-none border border-hairline/30 bg-canvas py-2 pl-9 pr-3 font-sans text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Navegação lateral */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          {filteredNav.length === 0 ? (
            <p className="px-3 py-4 font-sans text-xs text-muted">
              Nenhuma categoria encontrada.
            </p>
          ) : (
            filteredNav.map((item) => {
              const Icon = item.icon
              const isActive = item.id === activeCategory
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveCategory(item.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-none border-l-2 px-3 py-2.5 text-left font-sans text-sm transition',
                    isActive
                      ? 'border-primary bg-primary/10 font-semibold text-ink'
                      : 'border-transparent text-body hover:border-primary-bright hover:bg-surface-muted/60 hover:text-ink',
                  )}
                >
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      isActive ? 'text-primary' : 'text-muted',
                    )}
                  />
                  {item.label}
                </button>
              )
            })
          )}
        </nav>

        {/* Footer da sidebar */}
        <div className="flex items-center justify-between border-t border-hairline/30 px-6 py-4">
          <span className="font-mono text-xs text-muted">v1.0.0</span>
          <a
            href="/"
            className="flex items-center gap-1 font-sans text-xs text-muted transition hover:text-primary-bright"
          >
            Voltar ao site
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </aside>

      {/* ---- Área principal / Preview ---- */}
      <main className="flex-1 overflow-y-auto">
        {/* Cabeçalho com título dinâmico + eyebrow */}
        <header className="border-b border-hairline/30 bg-canvas px-10 py-8">
          <p className="flex items-center gap-2 text-eyebrow uppercase text-muted">
            <span className="h-0.5 w-4 bg-primary" aria-hidden="true" />
            Component Library
          </p>
          <h1 className="mt-2 font-sans text-3xl font-bold text-ink">
            {activeCategory}
          </h1>
        </header>

        {/* Conteúdo da categoria ativa */}
        <div className="px-10 py-10">
          {activeCategory === 'Buttons' ? (
            <div className="space-y-8">
              <LibraryComponentItem
                title="Button Primary"
                description="CTA principal: Fundo gradiente em ouro no estado normal, vira cor sólida no hover com projeção de brilho dourado e seta rotacionada em -45 graus."
                code={`import { Button } from '../components/ui/button'
import { ArrowRight } from 'lucide-react'

<div className="bg-surface-teal p-10 flex justify-center">
  <Button icon={ArrowRight}>Fale com um Especialista</Button>
</div>`}
              >
                <div className="w-full bg-surface-teal p-10 rounded-sm flex justify-center">
                  <Button icon={ArrowRight}>Fale com um Especialista</Button>
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="Button Secondary"
                description="Ação secundária: Fundo semitransparente (15% de opacidade) e texto dourado no estado normal. No hover, vira fundo sólido dourado com texto escuro e brilho (glow shadow) de 24px."
                code={`import { Button } from '../components/ui/button'

<div className="bg-canvas p-10 flex justify-center border border-hairline/30">
  <Button variant="secondary">Veja Demo Interativa</Button>
</div>`}
              >
                <div className="w-full bg-canvas p-10 rounded-sm flex justify-center border border-hairline/30">
                  <Button variant="secondary">Veja Demo Interativa</Button>
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="Button Sizes & States"
                description="Demonstração dos tamanhos (sm, md) e estado desabilitado (disabled)."
                code={`import { Button } from '../components/ui/button'
import { ArrowRight } from 'lucide-react'

<Button size="sm" icon={ArrowRight}>Botão Pequeno (Primário)</Button>
<Button variant="secondary" size="sm">Botão Pequeno (Secundário)</Button>
<Button disabled icon={ArrowRight}>Desabilitado (Primário)</Button>
<Button variant="secondary" disabled>Desabilitado (Secundário)</Button>`}
              >
                <div className="w-full bg-surface-teal p-10 rounded-sm flex flex-wrap justify-center gap-md">
                  <Button size="sm" icon={ArrowRight}>Botão Pequeno (Primário)</Button>
                  <Button variant="secondary" size="sm">Botão Pequeno (Secundário)</Button>
                  <Button disabled icon={ArrowRight}>Desabilitado (Primário)</Button>
                  <Button variant="secondary" disabled>Desabilitado (Secundário)</Button>
                </div>
              </LibraryComponentItem>
            </div>
          ) : activeCategory === 'Navigation' ? (
            <div className="space-y-8">
              <LibraryComponentItem
                title="TextLink"
                description="Links de texto para menus de navegação. Apresentam borda inferior transparente que vira dourada no hover e muda de cor no estado ativo."
                code={`import { TextLink } from '../components/ui/text-link'

{/* Exibidos sobre o fundo petróleo institucional da navbar */}
<div className="bg-surface-teal p-8 flex items-center justify-center gap-6">
  <TextLink href="#">Normal</TextLink>
  
  {/* Para fins de simulação estática de hover na biblioteca */}
  <TextLink href="#" className="border-accent text-on-dark">Hover Simulado</TextLink>
  
  <TextLink href="#" active={true}>Active</TextLink>
</div>`}
              >
                <div className="w-full bg-surface-teal p-8 rounded-sm flex items-center justify-center gap-6">
                  <TextLink href="#">Normal</TextLink>
                  <TextLink href="#" className="border-accent text-on-dark">Hover Simulado</TextLink>
                  <TextLink href="#" active={true}>Active</TextLink>
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="DropdownLink"
                description="Menu suspenso acionado por hover, com rotação suave do chevron em 180 graus. Exibido sobre fundo escuro com altura mínima para abertura do menu."
                code={`import { DropdownLink } from '../components/ui/dropdown-link'

const mockItems = [
  { label: 'CORE', href: '#core' },
  { label: 'NORTH', href: '#north' },
  { label: 'LINK', href: '#link' }
]

<div className="bg-surface-teal p-10 min-h-[250px] flex justify-center">
  <DropdownLink title="Módulos" items={mockItems} />
</div>`}
              >
                <div className="w-full bg-surface-teal p-10 rounded-sm min-h-[250px] flex justify-center">
                  <DropdownLink
                    title="Módulos"
                    items={[
                      { label: 'CORE', href: '#core' },
                      { label: 'NORTH', href: '#north' },
                      { label: 'LINK', href: '#link' },
                    ]}
                  />
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="SectionTab"
                description="Abas de navegação para seções interativas. Inativas usam azul petróleo translúcido com desfoque de fundo (backdrop-blur). Ativas ou sob hover mudam para o teal escuro principal (bg-primary)."
                code={`import { SectionTab } from '../components/ui/section-tab'

<div className="bg-canvas p-10 flex flex-wrap gap-4 justify-center border border-hairline/30">
  <SectionTab eyebrow="PILAR 01" title="Outra Solução" active={false} />
  <SectionTab eyebrow="PILAR 02" title="Soluções Financeira Inteligente" active={true} />
</div>`}
              >
                <div className="w-full bg-canvas p-10 rounded-sm flex flex-wrap gap-4 justify-center border border-hairline/30">
                  <SectionTab eyebrow="PILAR 01" title="Outra Solução" active={false} />
                  <SectionTab eyebrow="PILAR 02" title="Soluções Financeira Inteligente" active={true} />
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="CarouselDots"
                description="Indicador de paginação (bullets/dots) para carrosséis e sliders. Total de 3 dots. O dot ativo exibe a cor dourada com brilho projetado (glow dourado) e os inativos usam bg-muted."
                code={`import { useState } from 'react'
import { CarouselDots } from '../components/ui/carousel-dots'

const [activeIndex, setActiveIndex] = useState(0)

<div className="bg-surface-teal p-10 flex justify-center">
  <CarouselDots 
    total={3} 
    activeIndex={activeIndex} 
    onDotClick={setActiveIndex} 
  />
</div>`}
              >
                <div className="w-full bg-surface-teal p-10 rounded-sm flex justify-center items-center">
                  <CarouselDots
                    total={3}
                    activeIndex={carouselActiveIndex}
                    onDotClick={setCarouselActiveIndex}
                  />
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="AppStoreBadge (Botões de Download de Aplicativo)"
                description="Botões de download de aplicativos para a Apple App Store e Google Play. Apresentam visualização de alta qualidade através de SVGs vetoriais auto-contidos com efeito de leve escala e opacidade no hover."
                code={`import { AppStoreBadge } from '../components/ui/app-store-badge'

<div className="bg-surface-card p-6 flex gap-4 justify-center border border-hairline/30 rounded-lg">
  <AppStoreBadge store="google" href="#" />
  <AppStoreBadge store="apple" href="#" />
</div>`}
              >
                <div className="w-full bg-surface-card p-8 rounded-sm flex gap-4 items-center justify-center border border-hairline/30">
                  <AppStoreBadge store="google" href="#" />
                  <AppStoreBadge store="apple" href="#" />
                </div>
              </LibraryComponentItem>
            </div>
          ) : activeCategory === 'Eyebrow & Lists' ? (
            <div className="space-y-8">
              <LibraryComponentItem
                title="Hat v2 (Interactive Pilar Tag)"
                description="Tag de pilar interativa com borda/texto dourados no estado normal, vira preenchida de ouro com texto escuro no hover. Mostrada sobre fundo claro e escuro para validar contraste."
                code={`import { Hat } from '../components/ui/hat'

{/* Exemplo Interativo no Fundo Claro */}
<div className="bg-canvas p-8 flex justify-center border border-hairline/30">
  <Hat as="button">PILAR 01</Hat>
</div>

{/* Exemplo Interativo no Fundo Escuro */}
<div className="bg-surface-teal p-8 flex justify-center rounded-sm">
  <Hat as="button">PILAR 01</Hat>
</div>`}
              >
                <div className="w-full flex flex-col gap-6">
                  {/* Fundo Claro */}
                  <div className="w-full bg-canvas p-8 rounded-sm flex justify-center border border-hairline/30">
                    <Hat as="button">PILAR 01</Hat>
                  </div>
                  {/* Fundo Escuro */}
                  <div className="w-full bg-surface-teal p-8 rounded-sm flex justify-center">
                    <Hat as="button">PILAR 01</Hat>
                  </div>
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="EyebrowLabel (Hat/Eyebrow principal)"
                description="Rótulo principal de seções. Exibe o glifo ✦ em SVG e o texto em caixa alta dourados, transicionando suavemente para o azul petróleo (primary) sob hover."
                code={`import { EyebrowLabel } from '../components/ui/eyebrow-label'

<div className="bg-canvas p-8 flex justify-center border border-hairline/30">
  <EyebrowLabel>Módulos</EyebrowLabel>
</div>`}
              >
                <div className="w-full bg-canvas p-8 rounded-sm flex justify-center border border-hairline/30">
                  <EyebrowLabel>Módulos</EyebrowLabel>
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="Divider (Separador estrutural curto)"
                description="Separador dourado curto de 48px x 3px com cantos arredondados (rounded-full). Oculto para leitores de tela por ser decorativo (aria-hidden='true')."
                code={`import { Divider } from '../components/ui/divider'

{/* Exemplo de divisor base centralizado */}
<div className="bg-canvas p-8 flex justify-center border border-hairline/30">
  <Divider className="mx-auto" />
</div>

<div className="bg-surface-teal p-8 flex justify-center rounded-sm">
  <Divider className="mx-auto" />
</div>`}
              >
                <div className="w-full flex flex-col gap-6">
                  {/* Fundo Claro */}
                  <div className="w-full bg-canvas p-8 rounded-sm flex justify-center border border-hairline/30">
                    <Divider className="mx-auto" />
                  </div>
                  {/* Fundo Escuro */}
                  <div className="w-full bg-surface-teal p-8 rounded-sm flex justify-center">
                    <Divider className="mx-auto" />
                  </div>
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="Accordion (Painel Expansível)"
                description="Painéis colapsáveis interativos com contornos finos de 0.5px. Exibe contorno e texto em azul petróleo quando fechado, e dourados no hover ou quando aberto. Transição fluida via CSS Grid."
                code={`import { useState } from 'react'
import { AccordionItem } from '../components/ui/accordion'
import { Building2, Users } from 'lucide-react'

const [openAccordion, setOpenAccordion] = useState('instituicao')

<div className="bg-canvas p-6 flex flex-col gap-3 border border-hairline/30">
  <AccordionItem
    title="Instituição"
    icon={Building2}
    isOpen={openAccordion === 'instituicao'}
    onClick={() => setOpenAccordion(openAccordion === 'instituicao' ? '' : 'instituicao')}
  >
    Define Unidades, Departamentos e Setores. Configura vínculos de gestores. 
    Define as datas de ciclo de presença, financeiro e congelamento dos registros.
  </AccordionItem>
  
  <AccordionItem
    title="Profissionais"
    icon={Users}
    isOpen={openAccordion === 'profissionais'}
    onClick={() => setOpenAccordion(openAccordion === 'profissionais' ? '' : 'profissionais')}
  >
    Controle completo de escalas de trabalho, perfis profissionais e permissões de acesso da equipe.
  </AccordionItem>
</div>`}
              >
                <div className="w-full bg-canvas p-6 rounded-sm flex flex-col gap-3 border border-hairline/30">
                  <AccordionItem
                    title="Instituição"
                    icon={Building2}
                    isOpen={openAccordion === 'instituicao'}
                    onClick={() => setOpenAccordion(openAccordion === 'instituicao' ? '' : 'instituicao')}
                  >
                    Define Unidades, Departamentos e Setores. Configura vínculos de gestores. Define as datas de ciclo de presença, financeiro e congelamento dos registros.
                  </AccordionItem>
                  <AccordionItem
                    title="Profissionais"
                    icon={Users}
                    isOpen={openAccordion === 'profissionais'}
                    onClick={() => setOpenAccordion(openAccordion === 'profissionais' ? '' : 'profissionais')}
                  >
                    Controle completo de escalas de trabalho, perfis profissionais e permissões de acesso da equipe.
                  </AccordionItem>
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="TableCheck (Marcador de Tabela)"
                description="Marcador circular (24px) contendo um ícone de check de 12px. Utilizado em tabelas comparativas. Disponível em 3 variantes: success (verde), info (azul) e accent (dourado)."
                code={`import { TableCheck } from '../components/ui/table-check'

<div className="bg-surface-card p-6 flex gap-4 justify-center border border-hairline/30">
  <TableCheck variant="success" />
  <TableCheck variant="info" />
  <TableCheck variant="accent" />
</div>`}
              >
                <div className="w-full bg-surface-card p-6 rounded-sm flex gap-4 justify-center border border-hairline/30">
                  <TableCheck variant="success" />
                  <TableCheck variant="info" />
                  <TableCheck variant="accent" />
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="ChecklistItem (Item de Checklist Interativo)"
                description="Item de lista de benefícios com marcador circular (20px). No hover, o círculo preenche com degradê dourado, e o texto adjacente ganha ênfase (peso semibold e cor ink)."
                code={`import { ChecklistItem } from '../components/ui/checklist-item'

<ul className="flex flex-col gap-4 bg-surface-card p-8 border border-hairline/30 rounded-lg w-full max-w-[28rem] mx-auto">
  <ChecklistItem>Governança e compliance, da escala ao pagamento.</ChecklistItem>
  <ChecklistItem>Gestão inteligente de turnos e presenças.</ChecklistItem>
  <ChecklistItem>Integração completa com o sistema financeiro.</ChecklistItem>
</ul>`}
              >
                <div className="w-full bg-canvas p-6 rounded-sm flex flex-col items-stretch border border-hairline/30">
                  <ul className="flex flex-col gap-4 bg-surface-card p-8 border border-hairline/30 rounded-lg w-full max-w-[28rem] mx-auto">
                    <ChecklistItem>Governança e compliance, da escala ao pagamento.</ChecklistItem>
                    <ChecklistItem>Gestão inteligente de turnos e presenças.</ChecklistItem>
                    <ChecklistItem>Integração completa com o sistema financeiro.</ChecklistItem>
                  </ul>
                </div>
              </LibraryComponentItem>
            </div>
          ) : activeCategory === 'Cards' ? (
            <div className="space-y-8">
              <LibraryComponentItem
                title="GlassCard (Card Glassmorphism)"
                description="Card informativo translúcido com desfoque de fundo (backdrop-blur). Renderizado sobre um gradiente escuro vibrante para demonstrar o efeito de vidro."
                code={`import { GlassCard } from '../components/ui/glass-card'

<div className="bg-gradient-to-br from-primary via-primary-mid to-accent/20 p-10 flex justify-center w-full rounded-sm overflow-hidden">
  <GlassCard 
    eyebrow="O QUE É" 
    description="Desenho das posições necessárias para que a Operação funcione de maneira segura e eficiente. Gestão de Presença, Escala e Profissionais." 
  />
</div>`}
              >
                <div className="bg-gradient-to-br from-primary via-primary-mid to-accent/20 p-10 flex justify-center w-full rounded-sm overflow-hidden relative">
                  {/* Círculo luminoso flutuando por trás para provar o efeito de blur do vidro */}
                  <div className="absolute top-1/4 left-1/3 w-32 h-32 rounded-full bg-accent/45 blur-2xl pointer-events-none" />
                  <GlassCard
                    eyebrow="O QUE É"
                    description="Desenho das posições necessárias para que a Operação funcione de maneira segura e eficiente. Gestão de Presença, Escala e Profissionais."
                    className="relative z-10"
                  />
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="FeatureCard (Card de Destaque com Borda)"
                description="Card estrutural com borda esquerda de 4px e título serifado. Suporta opcionalmente ícone ao lado do título e chamada de ação de texto na base."
                code={`import { FeatureCard } from '../components/ui/feature-card'
import { ArrowRight } from 'lucide-react'

{/* Exemplo básico */}
<FeatureCard 
  title="Plano Operativo" 
  description="A Eficiência que Otimiza Operações." 
/>

{/* Exemplo com ícone e botão de ação */}
<FeatureCard 
  title="Plano Operativo" 
  description="A Eficiência que Otimiza Operações." 
  icon={ArrowRight}
  buttonText="Saiba mais"
/>`}
              >
                <div className="w-full bg-surface-muted/40 p-8 rounded-sm flex flex-col md:flex-row gap-6 justify-center border border-hairline/30">
                  <FeatureCard
                    title="Plano Operativo"
                    description="A Eficiência que Otimiza Operações."
                    className="max-w-[340px]"
                  />
                  <FeatureCard
                    title="Plano Operativo"
                    description="A Eficiência que Otimiza Operações."
                    icon={ArrowRight}
                    buttonText="Saiba mais"
                    className="max-w-[340px]"
                  />
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="ModuleCard (Card de Módulos do Sistema)"
                description="Card escuro (surface-teal) de 10px de arredondamento com mockup mobile, título serifado, subtítulo dourado e chamada de botão Saiba Mais (Button variant='secondary')."
                code={`import { ModuleCard } from '../components/ui/module-card'
import coreScreenshot from '../assets/Screenshot 2026-06-17 at 15.37.01 1 1.png'
import northScreenshot from '../assets/Screenshot 2026-06-17 at 15.37.01 1 3.png'
import linkScreenshot from '../assets/Screenshot 2026-06-17 at 15.37.01 1 5.png'

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-canvas p-8">
  <ModuleCard
    title="FixYou CORE"
    subtitle="Governança aplicada na Gestão de Pessoas."
    description="Módulo base que estrutura sua Instituição, conecta gestores e profissionais, e integra o Plano Operativo à Qualificação e Gestão da Presença."
    imageSrc={coreScreenshot}
    buttonText="Ver Detalhes"
    buttonHref="#/core"
  />
  <ModuleCard
    title="FixYou NORTH"
    subtitle="Norte Financeiro."
    description="Gestão de pagamentos para diferentes contratos e prestadores de serviços. Consolidação transparente do planejado versus realizado."
    imageSrc={northScreenshot}
    buttonText="Ver Detalhes"
    buttonHref="#/north"
  />
  <ModuleCard
    title="FixYou LINK"
    subtitle="A conexão da Valorização Humana à Excelência."
    description="Visualização da Operação em tempo real. Relatórios consolidados, acompanhamento de escalas ativas e facilitação do fechamento de ciclos."
    imageSrc={linkScreenshot}
    buttonText="Ver Detalhes"
    buttonHref="#/link"
  />
</div>`}
              >
                <div className="w-full bg-canvas p-8 rounded-sm border border-hairline/30">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <ModuleCard
                      title="FixYou CORE"
                      subtitle="Governança aplicada na Gestão de Pessoas."
                      description="Módulo base que estrutura sua Instituição, conecta gestores e profissionais, e integra o Plano Operativo à Qualificação e Gestão da Presença."
                      imageSrc={coreScreenshot}
                      buttonText="Ver Detalhes"
                      buttonHref="#/core"
                    />
                    <ModuleCard
                      title="FixYou NORTH"
                      subtitle="Norte Financeiro."
                      description="Gestão de pagamentos para diferentes contratos e prestadores de serviços. Consolidação transparente do planejado versus realizado."
                      imageSrc={northScreenshot}
                      buttonText="Ver Detalhes"
                      buttonHref="#/north"
                    />
                    <ModuleCard
                      title="FixYou LINK"
                      subtitle="A conexão da Valorização Humana à Excelência."
                      description="Visualização da Operação em tempo real. Relatórios consolidados, acompanhamento de escalas ativas e facilitação do fechamento de ciclos."
                      imageSrc={linkScreenshot}
                      buttonText="Ver Detalhes"
                      buttonHref="#/link"
                    />
                  </div>
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="ValueCard (Card de Valores ÉGIDE)"
                description="Card dinâmico para os valores da empresa. Apresenta um badge no topo com a letra do valor centralizada e tipografia em sans-serif. Exibido em um grid de 5 colunas."
                code={`import { ValueCard } from '../components/ui/value-card'

<div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-surface-muted/50 p-6 rounded-lg">
  <ValueCard letter="É" title="Ética" description="Base de tudo que fazemos." />
  <ValueCard letter="G" title="Governança" description="Transparência em cada processo." />
  <ValueCard letter="I" title="Inovação" description="Tecnologia que resolve problemas reais." />
  <ValueCard letter="D" title="Desenvolvimento Humano" description="Pessoas no centro da estratégia." />
  <ValueCard letter="E" title="Eficiência e Excelência" description="Resultados que transformam organizações." />
</div>`}
              >
                <div className="w-full bg-surface-muted/50 p-6 rounded-sm border border-hairline/30">
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <ValueCard letter="É" title="Ética" description="Base de tudo que fazemos." />
                    <ValueCard letter="G" title="Governança" description="Transparência em cada processo." />
                    <ValueCard letter="I" title="Inovação" description="Tecnologia que resolve problemas reais." />
                    <ValueCard letter="D" title="Desenvolvimento Humano" description="Pessoas no centro da estratégia." />
                    <ValueCard letter="E" title="Eficiência e Excelência" description="Resultados que transformam organizações." />
                  </div>
                </div>
              </LibraryComponentItem>
            </div>
          ) : activeCategory === 'Data Display' ? (
            <div className="space-y-8">
              <LibraryComponentItem
                title="Table Comparison (Tabela Comparativa)"
                description="Visualização da tabela comparativa utilizando cabeçalhos e linhas de TableRow estruturadas com TableCheck para mapeamento de módulos."
                code={`import { TableRow } from '../components/ui/table-row'

<div className="bg-surface-card p-6 border border-hairline/30 rounded-lg">
  <h3 className="text-accent font-bold uppercase text-sm mb-4">PROFISSIONAIS</h3>
  <TableRow label="Cadastro de Profissionais" checks={['success', null, null]} />
  <TableRow label="Gestão da Remuneração Fixa" checks={[null, 'info', null]} />
  <TableRow label="Gestão de Banco de Horas" checks={[null, null, 'accent']} />
</div>`}
              >
                <div className="w-full bg-canvas p-6 rounded-sm flex justify-center border border-hairline/30">
                  <div className="bg-surface-card p-6 border border-hairline/30 rounded-lg w-full max-w-[800px] overflow-hidden">
                    <h3 className="text-accent font-sans font-bold uppercase text-sm mb-4 tracking-[1.4px]">
                      PROFISSIONAIS
                    </h3>
                    <TableRow label="Cadastro de Profissionais" checks={['success', null, null]} />
                    <TableRow label="Gestão da Remuneração Fixa" checks={[null, 'info', null]} />
                    <TableRow label="Gestão de Banco de Horas" checks={[null, null, 'accent']} />
                  </div>
                </div>
              </LibraryComponentItem>
            </div>
          ) : activeCategory === 'Forms' ? (
            <div className="space-y-8">
              <LibraryComponentItem
                title="Input (Primitivo de Input Underline)"
                description="Input de formulário transparente com rótulo dourado superior, preenchimento em branco e borda inferior dourada suave. Possui foco e suporte para exibição de erros."
                code={`import { Input } from '../components/ui/input'

{/* Estado Normal */}
<Input label="E-mail" placeholder="seu@email.com" />

{/* Estado com Erro */}
<Input label="E-mail" placeholder="seu@email.com" error="E-mail é obrigatório" />`}
              >
                <div className="w-full bg-surface-teal p-8 rounded-sm flex flex-col md:flex-row gap-6 border border-hairline/30">
                  <Input label="E-mail (Normal)" placeholder="seu@email.com" />
                  <Input label="E-mail (Erro)" placeholder="seu@email.com" error="E-mail é obrigatório" />
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="Textarea (Primitivo de Textarea Underline)"
                description="Textarea transparente de 148px de altura com redimensionamento desativado, projetado para recepção de mensagens longas."
                code={`import { Textarea } from '../components/ui/textarea'

<Textarea label="Mensagem" placeholder="Escreva aqui a sua mensagem" />`}
              >
                <div className="w-full bg-surface-teal p-8 rounded-sm border border-hairline/30">
                  <Textarea label="Mensagem" placeholder="Escreva aqui a sua mensagem" />
                </div>
              </LibraryComponentItem>

              <LibraryComponentItem
                title="ContactForm (Molécula do Formulário de Contato)"
                description="Molécula funcional completa. Organizada em grid responsivo de 2 colunas, com validação de campos vazios/formatos, simulação de envio com delay de 1.2s e tela de sucesso animada."
                code={`import { ContactForm } from '../components/ui/contact-form'

<div className="bg-surface-teal p-8 rounded-xl max-w-3xl mx-auto">
  <ContactForm />
</div>`}
              >
                <div className="w-full bg-canvas p-6 rounded-sm border border-hairline/30 flex flex-col items-stretch">
                  <div className="bg-surface-teal p-8 rounded-xl w-full max-w-3xl mx-auto border border-white/5 shadow-lg">
                    <ContactForm />
                  </div>
                </div>
              </LibraryComponentItem>
            </div>
          ) : (
            <CategoryContent category={activeCategory} />
          )}
        </div>
      </main>
    </div>
  )
}
