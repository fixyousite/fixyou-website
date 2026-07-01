import React from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'

// Importação das 4 logos dos parceiros
import logoHotmilk from '../../assets/hotmilk.png'
import logoInovabra from '../../assets/inovabra.png'
import logoFcamera from '../../assets/fcamera.png'
import logoCwb from '../../assets/cwb.png'

// Array de dados dos parceiros
const PARTNERS = [
  { src: logoHotmilk, alt: 'Hotmilk PUCPR' },
  { src: logoInovabra, alt: 'Inovabra' },
  { src: logoFcamera, alt: 'FCamara' },
  { src: logoCwb, alt: 'CWB' },
]

// Variantes do cabeçalho
const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 18 },
  },
}

// Variantes do grid/flex com stagger
const gridVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
}

// Variante individual de cada logo
const logoVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 70, damping: 15 },
  },
}

/**
 * Seção <AboutPartners /> — Parceiros Estratégicos
 *
 * Exibe a logo farm dos parceiros do ecossistema de inovação e tecnologia do grupo.
 * py-[100px] para espaçamento rigoroso, bg-white e efeitos de grayscale hover 
 * nas imagens para garantir elegância e consistência.
 */
export function AboutPartners() {
  return (
    <section className="w-full py-[100px] bg-white border-t border-hairline/20">
      <div className="container mx-auto px-6 flex flex-col items-center text-center">

        {/* Cabeçalho */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center text-center max-w-4xl mx-auto mb-12"
        >
          <EyebrowLabel>PARCEIROS</EyebrowLabel>
          <h2 className="mt-4 font-serif font-semibold text-3xl md:text-4xl lg:text-[44px] leading-[1.2] text-ink">
            Conheça nossos parceiros estratégicos
          </h2>
        </motion.div>

        {/* Grid/Flex de Logos com Stagger */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16 mt-12"
        >
          {PARTNERS.map((partner, index) => (
            <motion.div
              key={index}
              variants={logoVariants}
              className="w-[140px] h-12 md:w-[180px] md:h-16 flex items-center justify-center"
            >
              <img
                src={partner.src}
                alt={partner.alt}
                className="max-w-full max-h-full object-contain select-none pointer-events-none"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
