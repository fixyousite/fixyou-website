import React from 'react'
import { Hero } from '../components/sections/Hero'
import { Pillars } from '../components/sections/Pillars'
import { Modules } from '../components/sections/Modules'
import { Differentials } from '../components/sections/Differentials'
import { AppDownload } from '../components/sections/AppDownload'
import { AboutTeaser } from '../components/sections/AboutTeaser'
import { EgideValues } from '../components/sections/EgideValues'
import { OdsSection } from '../components/sections/OdsSection'

/**
 * Home — Página Inicial do FixYou
 * 
 * Reúne as seções da página institucional estruturada a partir do design system.
 */
export function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Pillars />
      <Modules />
      <Differentials />
      <AppDownload />
      <AboutTeaser />
      <EgideValues />
      <OdsSection />
    </main>
  )
}

