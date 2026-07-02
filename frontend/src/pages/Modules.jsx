import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ModulesHero } from '../components/sections/ModulesHero'
import { CoreModule } from '../components/sections/CoreModule'
import { NorthModule } from '../components/sections/NorthModule'
import { LinkModule } from '../components/sections/LinkModule'
import { ComparisonModal } from '../components/ui/ComparisonModal'

/**
 * Modules — Página "Módulos"
 * 
 * Apresenta detalhadamente as três soluções modulares da plataforma FixYou:
 * Gestão de Escala, Presença e Pagamento.
 */
export function Modules() {
  const [isComparisonOpen, setIsComparisonOpen] = useState(false)
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' })
        }, 150)
      }
    }
  }, [hash])

  return (
    <main className="w-full">
      <ModulesHero />
      <CoreModule onCompareClick={() => setIsComparisonOpen(true)} />
      <NorthModule onCompareClick={() => setIsComparisonOpen(true)} />
      <LinkModule onCompareClick={() => setIsComparisonOpen(true)} />

      {/* Modal Comparativo */}
      <ComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
      />
    </main>
  )
}
