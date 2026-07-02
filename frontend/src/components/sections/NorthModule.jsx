import React from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { Button } from '../ui/button'
import { ChecklistItem } from '../ui/checklist-item'
import { ArrowRight } from 'lucide-react'

import northMockup from '../../assets/north-mockup.png'

// Lista de Features do Módulo North
const NORTH_FEATURES = [
  'Pagamentos fixos e variáveis ligados ao Plano Operativo',
  'Regras Financeiras para contratos CLT, PJ, Societário e Outros',
  'Gestão interna da Operação de Antecipação financeira ou delegada a parceiros',
  'Relatórios Financeiros',
  'Inteligência, segurança e compliance',
]

// Variantes de animação de entrada com Spring Physics
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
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
 * Seção <NorthModule /> — FixYou NORTH
 * 
 * Grid com conteúdo à esquerda (com textos e lista claros sobre fundo escuro #184755),
 * e à direita o mockup de celular posicionado de forma absoluta na base/direita
 * no desktop (peeking phone) e em fluxo no mobile, replicando o AppDownload.
 */
export function NorthModule({ onCompareClick }) {
  return (
    <section id="north" className="relative w-full py-20 lg:py-[100px] bg-[#184755] overflow-visible lg:min-h-[600px] xl:min-h-[700px]">
      
      {/* Glow de Luz de Fundo atrás do celular */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-white opacity-[0.04] blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Coluna da Esquerda (Textos e Lista) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start w-full text-left relative z-20"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>O NORTE</EyebrowLabel>
          </motion.div>

          {/* Título Principal */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.2] text-white"
          >
            FixYou NORTH
          </motion.h2>

          {/* Subtítulo */}
          <motion.p
            variants={itemVariants}
            className="mt-2 font-sans font-medium text-white/80 text-lg"
          >
            O Norte Financeiro
          </motion.p>

          {/* Linha dourada */}
          <motion.div
            variants={itemVariants}
            className="w-[74px] h-[6px] bg-accent rounded-full my-6 shrink-0"
          />

          {/* Lista de Features */}
          <motion.ul
            variants={itemVariants}
            className="flex flex-col gap-4 mb-8 w-full"
          >
            {NORTH_FEATURES.map((feature, idx) => (
              <ChecklistItem key={idx} className="group">
                <span className="text-white/90 group-hover:text-white">
                  {feature}
                </span>
              </ChecklistItem>
            ))}
          </motion.ul>

          {/* Botão de Ação */}
          <motion.div variants={itemVariants} className="w-full sm:w-auto">
            <Button
              variant="primary"
              icon={ArrowRight}
              className="w-full sm:w-auto h-12 text-base"
              onClick={onCompareClick}
            >
              Clique e compare os módulos
            </Button>
          </motion.div>
        </motion.div>

        {/* Coluna da Direita (Mockup Mobile Peeking) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="pointer-events-none relative z-10 mx-auto mt-12 w-[80%] max-w-[320px] select-none lg:absolute lg:bottom-0 lg:right-0 lg:top-auto lg:mt-0 lg:w-[416px] lg:max-w-none lg:-translate-x-12 xl:w-[512px] xl:-translate-x-40 lg:-mt-[100px] xl:-mt-[140px]"
        >
          <img
            src={northMockup}
            alt="FixYou NORTH Interface"
            className="h-auto w-full object-contain"
          />
        </motion.div>

      </div>
    </section>
  )
}
