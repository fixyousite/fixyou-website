import React from 'react'
import { AboutHero } from '../components/sections/AboutHero'
import { WhatIsFixYou } from '../components/sections/WhatIsFixYou'
import { InteractiveDemo } from '../components/sections/InteractiveDemo'
import { JourneySection } from '../components/sections/JourneySection'
import { PastPresentFuture } from '../components/sections/PastPresentFuture'
import { AppDownload } from '../components/sections/AppDownload'

/**
 * AboutFixYou — Página "O FixYou"
 * 
 * Estrutura a página institucional contendo a história, missão e detalhes
 * de engenharia de processos do FixYou.
 */
export function AboutFixYou() {
  return (
    <main className="w-full">
      <AboutHero />
      <InteractiveDemo />
      <JourneySection />
      <PastPresentFuture />
      <AppDownload />
      <WhatIsFixYou />
    </main>
  )
}
