import { Helmet } from 'react-helmet-async'
import { ArrowRight } from 'lucide-react'

/**
 * HomePage — página de smoke da Fase 1.
 *
 * Objetivo: validar que as fontes (Playfair/DM Sans) e os tokens do Design
 * System (cores, tipografia, radius, spacing, sombra, focus-ring) compilam e
 * renderizam. NÃO é a home final — os componentes reais entram na Fase 2.
 *
 * Tokens exercitados aqui: bg-primary/surface-teal, text-on-dark, text-accent,
 * font-serif + text-h1 (display), text-eyebrow, text-lead, radius-sm/full,
 * spacing nomeado e shadow-focus-ring.
 */
export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>FixYou — Gestão de Pessoas e Operações Humanas | M33 Group</title>
        <meta
          name="description"
          content="FixYou é o software de gestão de pessoas e operações humanas do M33 Group. Governança como cuidado, não como controle — três módulos, uma plataforma."
        />
      </Helmet>

      <main className="min-h-screen bg-primary text-on-dark">
        <section className="mx-auto flex max-w-[1216px] flex-col items-start px-base py-section-lg md:px-section-lg">
          {/* Eyebrow assinatura ✦ */}
          <p className="text-eyebrow uppercase text-accent">
            <span aria-hidden="true">✦</span> Governança aplicada
          </p>

          {/* Divisor-assinatura: barra curta dourada 48x3 */}
          <span className="mt-base block h-[3px] w-12 bg-hairline-gold" />

          {/* Headline no token display (Playfair 60px) com uma frase em ouro */}
          <h1 className="mt-lg max-w-[14ch] font-serif text-h1 text-on-dark">
            A Governança aplicada onde importa:{' '}
            <span className="text-accent">Gestão de Pessoas</span>
          </h1>

          {/* Lead em DM Sans */}
          <p className="mt-lg max-w-[52ch] text-lead text-on-dark/80">
            O software de gestão de pessoas e operações humanas do M33 Group.
            Três módulos — CORE, NORTH e LINK — em uma plataforma que trata
            governança como cuidado, não como controle.
          </p>

          {/* CTAs: primário (ouro) + secundário (outline ouro) */}
          <div className="mt-xl flex flex-col gap-md sm:flex-row">
            {/* button-primary */}
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center gap-sm rounded-sm bg-accent px-lg text-button-md text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-active focus-visible:outline-none focus-visible:shadow-focus-ring"
            >
              Fale com um Especialista
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </button>

            {/* button-secondary */}
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center rounded-sm border-[1.5px] border-accent bg-transparent px-lg text-button-md text-accent transition-colors hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:shadow-focus-ring"
            >
              Veja Demo Interativa
            </button>
          </div>
        </section>
      </main>
    </>
  )
}
