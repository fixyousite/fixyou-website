import React from 'react'
import { CompanyHero } from '../components/sections/CompanyHero'
import { AboutGroup } from '../components/sections/AboutGroup'
import { MissionVisionValues } from '../components/sections/MissionVisionValues'
import { AboutESG } from '../components/sections/AboutESG'
import { AboutPartners } from '../components/sections/AboutPartners'

/**
 * AboutUs — Página "Quem Somos"
 * 
 * Apresenta a história do M33 Group, sua missão corporativa, valores, e a
 * integração do FixYou como plataforma do ecossistema do grupo.
 */
export function AboutUs() {
  return (
    <main className="w-full">
      <CompanyHero />
      <AboutGroup />
      <MissionVisionValues />
      <AboutESG />
      <AboutPartners />
    </main>
  )
}
