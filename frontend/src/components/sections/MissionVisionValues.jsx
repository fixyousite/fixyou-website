import React from 'react'
import { motion } from 'motion/react'
import { ValueCard } from '../ui/value-card'
import { FeatureCard } from '../ui/feature-card'

// Dados dos 5 valores do Projeto ÉGIDE
const EGIDE_VALUES = [
  { letter: 'É', title: 'Ética', description: 'Base de tudo que fazemos.' },
  { letter: 'G', title: 'Governança', description: 'Transparência em cada processo.' },
  { letter: 'I', title: 'Inovação', description: 'Tecnologia que resolve problemas reais.' },
  { letter: 'D', title: 'Desenvolvimento Humano', description: 'Pessoas no centro da estratégia.' },
  { letter: 'E', title: 'Eficiência e Excelência', description: 'Resultados que transformam organizações.' },
]

// Variantes de animação com Spring Physics
const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 16,
    },
  },
}

/**
 * Seção <MissionVisionValues />
 * 
 * Exibe a identidade corporativa do M33 Group: Missão, Visão e Valores.
 * Espaçamento de py-[100px] e gaps matemáticos de gap-y-[40px].
 * Reuso do componente FeatureCard (com borda esquerda dourada por padrão) e ValueCard.
 */
export function MissionVisionValues() {
  return (
    <section className="w-full py-[100px] bg-white">
      <div className="container mx-auto px-6 flex flex-col gap-y-[40px]">
        
        {/* Linha 1: Missão e Visão (Grid 50/50) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {/* Missão */}
          <motion.div variants={itemVariants} className="flex h-full">
            <FeatureCard
              title="Missão"
              description="Inspirar a transformação de organizações, impulsionando a inovação, a eficiência e a governança para criar um futuro de excelência."
              className="border-accent hover:border-primary"
            />
          </motion.div>

          {/* Visão */}
          <motion.div variants={itemVariants} className="flex h-full">
            <FeatureCard
              title="Visão"
              description="Criar um ecossistema integrado de soluções onde a inovação, a qualidade e a governança se unem para gerar valor – tornando o M33 Group sinônimo de excelência em gestão."
              className="border-accent hover:border-primary"
            />
          </motion.div>
        </motion.div>

        {/* Linha 2: Título Valores */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full text-left"
        >
          <motion.div variants={itemVariants}>
            <FeatureCard
              title="Valores"
              description={
                <>
                  Nossos valores são nossa proteção, nossa <span className="font-bold">ÉGIDE</span>.
                </>
              }
              className="border-accent hover:border-primary"
            />
          </motion.div>
        </motion.div>

        {/* Linha 3: Cards de Valores (Grid de 5) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          {EGIDE_VALUES.map((value) => (
            <motion.div key={value.letter} variants={itemVariants} className="flex h-full">
              <ValueCard
                letter={value.letter}
                title={value.title}
                description={value.description}
                className="h-full bg-white border border-gray-100 shadow-md hover:shadow-lg"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
