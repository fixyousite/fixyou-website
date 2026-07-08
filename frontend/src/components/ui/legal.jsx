import React from 'react'

/**
 * Primitivas de layout para páginas legais (Política de Privacidade, Termos).
 * Layout focado em leitura (max-w-3xl centralizado), tipografia do Design System.
 */
export function LegalLayout({ title, updatedAt, children }) {
  return (
    <main className="w-full min-h-screen bg-canvas pt-32 pb-24 md:pt-40">
      <div className="container mx-auto max-w-3xl px-6">
        <h1 className="mb-3 font-serif text-4xl font-bold leading-tight text-ink md:text-5xl">
          {title}
        </h1>
        {updatedAt ? (
          <p className="mb-12 font-sans text-sm text-muted">Última atualização: {updatedAt}</p>
        ) : null}
        {children}
      </div>
    </main>
  )
}

export function LegalHeading({ children }) {
  return (
    <h2 className="mt-12 mb-4 font-serif text-2xl font-bold leading-snug text-ink md:text-3xl">
      {children}
    </h2>
  )
}

export function LegalText({ children }) {
  return <p className="mb-5 font-sans text-lg leading-relaxed text-body">{children}</p>
}

export function LegalList({ children }) {
  return <ul className="mb-6 list-disc space-y-2 pl-6 font-sans text-lg text-body">{children}</ul>
}

export function LegalItem({ children }) {
  return <li className="leading-relaxed">{children}</li>
}
