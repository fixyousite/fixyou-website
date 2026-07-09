import React from 'react'
import { LPHero } from '../components/sections/LPHero'
import { LPThreePillars } from '../components/sections/LPThreePillars'
import { LPWhatIsFixYou } from '../components/sections/LPWhatIsFixYou'
import { LPHowItWorks } from '../components/sections/LPHowItWorks'
import { LPModules } from '../components/sections/LPModules'
import { LPDifferentials } from '../components/sections/LPDifferentials'
import { Footer } from '../components/layout/Footer'
import { EgideValues } from '../components/sections/EgideValues'
import { OdsSection } from '../components/sections/OdsSection'
import { AppDownload } from '../components/sections/AppDownload'
import { AboutPartners } from '../components/sections/AboutPartners'

/**
 * LandingPage — Rota isolada focada em conversão (/landing-page)
 * 
 * Estrutura vertical da LP:
 * 1. LPHero (Hero Section de conversão)
 * 2. LPWhatIsFixYou (Cards informativos dos pilares)
 * 3. LPThreePillars (Imagem reduzida dos pilares em círculo)
 * 4. LPHowItWorks (Cards de fluxo com pop-ups)
 * 5. LPModules (Módulos da plataforma em formato Grid)
 * 6. LPDifferentials (Grid 50/50 de diferenciais do software)
 * 7. Footer (Formulário integrado HubSpot no rodapé)
 */
export function LandingPage() {
  return (
    <main className="w-full min-h-screen bg-[#184755]">
      <LPHero />
      <LPWhatIsFixYou />
      <LPThreePillars />
      <LPHowItWorks />
      <LPModules />
      <LPDifferentials />
      <EgideValues />
      <OdsSection />
      <AppDownload />
      <AboutPartners />
      <Footer />
    </main>
  )
}
export default LandingPage
