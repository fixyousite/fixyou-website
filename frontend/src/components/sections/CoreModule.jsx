import React from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { Button } from '../ui/button'
import { ChecklistItem } from '../ui/checklist-item'
import { ArrowRight } from 'lucide-react'

import fixcoreNote from '../../assets/fixcore-note.png'

// Lista de Features do Módulo Core
const CORE_FEATURES = [
  'Desenho de Unidades, Departamentos, Setores e Posições',
  'Vínculos de Gestores e Profissionais',
  'Gestão de Qualificação e Preferências',
  'Gestão da Presença e de Pendências de Registros',
  'Gestão da Escala Matriz e Publicada',
  'App do Profissional + versão Web do Gestor',
  'Relatórios Essenciais',
  'Home com alertas da Operação – Passado, Presente e Futuro.',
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

// Animação para a imagem à esquerda
const imageVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

/**
 * Seção <CoreModule /> — FixYou CORE
 * 
 * Grid 50/50: Mockup do notebook à esquerda, conteúdo textual e lista de features
 * com animação em cascata à direita. py-[100px] para espaçamento rigoroso.
 */
export function CoreModule({ onCompareClick }) {
  return (
    <section id="core" className="w-full py-20 lg:py-[100px] bg-white overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Coluna da Esquerda (Mockup Notebook) */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex items-center justify-center w-full"
        >
          <img
            src={fixcoreNote}
            alt="Notebook Mockup - FixYou CORE"
            className="w-full h-auto object-contain max-h-[600px]"
          />
        </motion.div>

        {/* Coluna da Direita (Textos e Lista) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start w-full text-left"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>O DNA</EyebrowLabel>
          </motion.div>

          {/* Título Principal */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.2] text-ink"
          >
            FixYou CORE
          </motion.h2>

          {/* Subtítulo */}
          <motion.p
            variants={itemVariants}
            className="mt-2 font-sans font-medium text-body text-lg"
          >
            O Coração do Software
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
            {CORE_FEATURES.map((feature, idx) => (
              <ChecklistItem key={idx}>
                {feature}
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

      </div>
    </section>
  )
}
