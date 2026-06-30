import React from 'react'
import { motion } from 'motion/react'
import { ValueCard } from '../ui/value-card'

// Dados dos 5 valores do Projeto ÉGIDE
const EGIDE_VALUES = [
  { letter: 'É', title: 'Ética', description: 'Base de tudo que fazemos.' },
  { letter: 'G', title: 'Governança', description: 'Transparência em cada processo.' },
  { letter: 'I', title: 'Inovação', description: 'Tecnologia que resolve problemas reais.' },
  { letter: 'D', title: 'Desenvolvimento Humano', description: 'Pessoas no centro da estratégia.' },
  { letter: 'E', title: 'Eficiência e Excelência', description: 'Resultados que transformam organizações.' },
]

// Variantes de animação do cabeçalho
const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 18 },
  },
}

// Variantes do grid com stagger nos cards
const gridVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

// Variante individual de cada card
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 70, damping: 16 },
  },
}

/**
 * Seção EgideValues — "Nossos Valores — Projeto ÉGIDE"
 *
 * Fundo azul-petróleo profundo (#184755) com luz radial branca aplicada via
 * style inline (radial-gradient a partir do topo). Cabeçalho centralizado com
 * título serifado e subtítulo. Grid de 5 colunas de ValueCards em cascata.
 */
export function EgideValues() {
  return (
    <section
      className="relative w-full py-20 lg:py-24 overflow-hidden"
      style={{
        background:
          'radial-gradient(57.93% 57.93% at 50% -9.8%, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.00) 100%), #184755',
      }}
    >

      <div className="container mx-auto px-6 relative z-10">

        {/* Cabeçalho */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center text-center mb-12 lg:mb-16"
        >
          <h2 className="font-serif font-semibold text-3xl md:text-4xl lg:text-[48px] leading-[1.2] text-white">
            Nossos Valores —{' '}
            <span className="text-accent">Projeto ÉGIDE</span>
          </h2>

          <p className="mt-4 font-sans text-base text-white/80 leading-relaxed">
            Nossa base é a proteção total: da operação à retenção de talentos.
          </p>
        </motion.div>

        {/* Grid de 5 Cards */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {EGIDE_VALUES.map((value) => (
            <motion.div key={value.letter} variants={cardVariants}>
              <ValueCard
                letter={value.letter}
                title={value.title}
                description={value.description}
                className="h-full drop-shadow-[0px_18px_10px_rgba(0,0,0,0.1)]"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
