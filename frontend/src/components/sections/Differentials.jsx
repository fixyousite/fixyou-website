import React from 'react'
import { motion } from 'motion/react'
import { ChecklistItem } from '../ui/checklist-item'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { Divider } from '../ui/divider'

// Importação da imagem da vantagem competitiva
import vantagemHome from '../../assets/vantagem-home.png'

// Lista de diferenciais extraída fielmente do Figma
const DIFFERENTIALS_LIST = [
  'Gerenciar pessoas, processos e financeiro em uma única visão.',
  'Governança e compliance, da escala ao pagamento.',
  <><strong>NR-1:</strong> Do Diagnóstico ao Inventário de Riscos Psicossociais.</>,
  'Auxilia a prevenir o Burnout e a reter talentos.',
  'Valorização humana alinhada com eficiência operacional.',
  'Infraestrutura que gera confiança',
  'Agilidade ao tomar decisões',
  <><strong>ESG:</strong> Com o FixYou, sua empresa está alinhada às ODS da ONU: 3, 8, 12, 16 e 17.</>,
  'Promove a gestão justa, transparente e ética.'
]

// Variantes de animação do container principal
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Animação da imagem vindo da esquerda
const imageVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 15,
    },
  },
}

// Animação do cabeçalho de texto vindo da direita
const itemVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 16,
    },
  },
}

// Animação em cascata dos itens da lista
const listContainerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.25,
    },
  },
}

const listItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 85,
      damping: 14,
    },
  },
}

/**
 * Seção de Diferenciais (Differentials)
 * 
 * Apresenta a vantagem competitiva do FixYou com uma imagem e uma lista de diferenciais.
 * z-20 e pt-0 para conectar perfeitamente à seção clara anterior (Modules).
 * Utiliza components de design system: <ChecklistItem />, <EyebrowLabel /> e <Divider />.
 */
export function Differentials() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative w-full pb-20 md:pb-24 pt-0 bg-white text-[#101010] z-20"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Coluna Esquerda: Imagem */}
          <motion.div
            variants={imageVariants}
            className="w-full flex justify-center lg:justify-start"
          >
            <img
              src={vantagemHome}
              alt="Vantagens e Diferenciais FixYou"
              className="w-full max-w-[591px] h-auto object-contain rounded-[15px] select-none pointer-events-none"
            />
          </motion.div>

          {/* Coluna Direita: Cabeçalho, Divisor e Checklist */}
          <div className="flex flex-col items-start justify-center text-left">
            
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="mb-4">
              <EyebrowLabel>Vantagem Competitiva</EyebrowLabel>
            </motion.div>
            
            {/* Título Principal */}
            <motion.h2
              variants={itemVariants}
              className="font-serif font-bold text-4xl md:text-5xl text-[#101010] leading-[1.2] tracking-tight max-w-[555px]"
            >
              Diferenciais que definem <br className="hidden md:block" />{' '}
              <span className="text-accent">o Padrão FixYou</span>
            </motion.h2>

            {/* Divisor dourado de assinatura */}
            <motion.div variants={itemVariants} className="my-6">
              <Divider />
            </motion.div>

            {/* Lista de ChecklistItems */}
            <motion.ul
              variants={listContainerVariants}
              className="flex flex-col gap-4 w-full"
            >
              {DIFFERENTIALS_LIST.map((item, idx) => (
                <motion.div key={idx} variants={listItemVariants}>
                  <ChecklistItem>{item}</ChecklistItem>
                </motion.div>
              ))}
            </motion.ul>
            
          </div>

        </div>
      </div>
    </motion.section>
  )
}
