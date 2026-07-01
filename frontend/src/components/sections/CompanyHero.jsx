import React from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'

import heroQuemsomos from '../../assets/hero-quemsomos.png'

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

/**
 * Seção <CompanyHero />
 * 
 * Renderiza o bloco de abertura da página "Quem Somos" (M33 Group).
 * Utiliza uma imagem estática tratada em absoluto cobrindo todo o fundo.
 * Alinhado ao grid global com cascata de animações e otimização responsiva.
 */
export function CompanyHero() {
  return (
    <section className="relative w-full min-h-[90vh] lg:min-h-screen bg-[#184755] flex items-center justify-start overflow-hidden">
      {/* Imagem de Fundo Estática Tratada */}
      <img
        src={heroQuemsomos}
        alt="Quem Somos - M33 Group"
        className="absolute inset-0 w-full h-full object-cover object-[70%_center] lg:object-[center_right] z-0 select-none pointer-events-none"
      />

      {/* Overlay escuro apenas para mobile para garantir contraste e legibilidade */}
      <div className="absolute inset-0 bg-black/55 lg:hidden z-[1] pointer-events-none" />

      {/* Conteúdo com Grid/Grid Limit */}
      <div className="container mx-auto px-6 relative z-10 pt-24 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full lg:max-w-[50%] flex flex-col items-start text-left"
        >
          {/* Título Principal */}
          <motion.h1
            variants={itemVariants}
            className="font-serif font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.15] tracking-tight"
          >
            <span className="text-accent">Inovação e Governança</span> <br className="hidden sm:block" />
            para Operações Humanas.
          </motion.h1>

          {/* Divisor dourado */}
          <motion.div
            variants={itemVariants}
            className="w-[74px] h-[6px] bg-accent rounded-full my-6 shrink-0"
          />

          {/* Parágrafo de Destaque */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-white text-lg font-medium mb-4 leading-relaxed"
          >
            Não somos apenas uma empresa. Somos um grupo.
          </motion.p>

          {/* Parágrafo de Descrição */}
          <motion.p
            variants={itemVariants}
            className="font-sans font-normal text-white/90 text-base leading-relaxed"
          >
            O M33 Group reúne soluções integradas para transformar negócios. O FixYou é uma das
            empresas do grupo, especializada em gestão de pessoas e operações humanas – garantindo
            que as pessoas certas estejam no lugar certo, na hora certa.
          </motion.p>

          {/* Botão de Ação */}
          <motion.div variants={itemVariants} className="mt-8 w-full sm:w-auto">
            <a href="#m33-group" className="w-full sm:w-auto">
              <Button
                variant="primary"
                icon={ArrowRight}
                className="w-full sm:w-auto h-12 text-base"
              >
                Conheça o Grupo
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
