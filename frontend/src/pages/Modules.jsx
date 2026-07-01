import React, { useState } from 'react'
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
