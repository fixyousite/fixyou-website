import React from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { FeatureCard } from '../ui/feature-card'

// Importação da imagem correta do Figma (Pilares em Círculo)
import oqueeImage from '../../assets/pilares-circulo-about.png'

// Dados dos três pilares do FixYou
const PILLARS_DATA = [
  {
    title: 'Plano Operativo',
    description: 'A Eficiência que Otimiza Operações.',
  },
  {
    title: 'Solução Financeira Inteligente',
    description: 'Flexibilidade e Controle ao seu Alcance.',
  },
  {
    title: 'Valorização Humana',
    description: 'Respeitando as normas, valorizando a vida.',
  },
]

// Variantes de animação de entrada com Spring Physics
const containerVariants = {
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

// Animação independente para a imagem da esquerda
const imageVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 60,
      damping: 18,
      duration: 0.8,
    },
  },
}

/**
 * Seção <WhatIsFixYou />
 * 
 * Apresenta a essência e os 3 pilares do FixYou.
 * Grid 50/50 clássico: Imagem de destaque à esquerda, conteúdo e FeatureCards à direita.
 * py-20 lg:py-[100px] para respeitar o espaçamento generoso do Figma.
 */
export function WhatIsFixYou() {
  return (
    <section className="w-full py-20 lg:py-[100px] bg-canvas">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Coluna da Esquerda (Imagem de Destaque) */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="h-full flex items-center justify-center"
        >
          <img
            src={oqueeImage}
            alt="Destaque FixYou - Plataforma Operativa"
            className="w-full max-w-[500px] aspect-square object-contain"
          />
        </motion.div>

        {/* Coluna da Direita (Conteúdo e Cards em Cascata) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start w-full text-left"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>O QUE É O FIXYOU</EyebrowLabel>
          </motion.div>

          {/* Título Principal */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.2] text-ink"
          >
            Três pilares. Uma plataforma.{' '}
            <span className="text-accent">Operação completa.</span>
          </motion.h2>

          {/* Descrição */}
          <motion.p
            variants={itemVariants}
            className="mt-6 font-sans font-normal text-body text-base leading-relaxed"
          >
            O FixYou foi criado para ir além do software de RH tradicional. A plataforma integra
            dados da operação, do financeiro e das pessoas em tempo real, para que gestores tomem
            decisões com clareza, segurança e governança.
          </motion.p>

          {/* Divisor dourado */}
          <motion.div
            variants={itemVariants}
            className="w-[74px] h-[6px] bg-accent rounded-full my-8 shrink-0"
          />

          {/* Lista de Pilares (FeatureCards com borda esquerda dourada/accent) */}
          <motion.div
            variants={itemVariants}
            className="w-full flex flex-col gap-6"
          >
            {PILLARS_DATA.map((pilar, index) => (
              <FeatureCard
                key={index}
                title={pilar.title}
                description={pilar.description}
                className="hover:shadow-md border-primary hover:border-accent"
              />
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
