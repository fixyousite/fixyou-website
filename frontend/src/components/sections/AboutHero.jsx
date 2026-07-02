import React from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'

import heroOfixyou from '../../assets/hero-ofixyou.png'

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
 * Seção <AboutHero />
 * 
 * Renderiza o bloco de abertura da página "O FixYou".
 * Utiliza uma imagem estática tratada em absoluto cobrindo todo o fundo.
 * Alinhado ao grid global (container mx-auto px-6) com cascata de animações.
 */
export function AboutHero() {
  // Função para rolar suavemente até o rodapé de contato
  const handleScrollToContact = () => {
    const footerEl = document.getElementById('contato')
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Função para rolar suavemente até a demonstração interativa logo abaixo
  const handleScrollToDemo = () => {
    const demoEl = document.getElementById('demo-interativa')
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative w-full min-h-[90vh] lg:min-h-screen bg-[#184755] flex items-center justify-start overflow-hidden">
      {/* Imagem de Fundo Estática Tratada */}
      <img
        src={heroOfixyou}
        alt="FixYou Hero"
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
            A plataforma que conecta <br className="hidden sm:block" />
            <span className="text-accent">Governança, Operação e Pessoas.</span>
          </motion.h1>

          {/* Divisor dourado */}
          <motion.div
            variants={itemVariants}
            className="w-[74px] h-[6px] bg-accent rounded-full my-6 shrink-0"
          />

          {/* Parágrafo de Descrição */}
          <motion.p
            variants={itemVariants}
            className="font-sans font-normal text-white/90 text-base sm:text-lg leading-relaxed"
          >
            O FixYou é mais do que um software de gestão de pessoas. É uma infraestrutura
            de segurança operacional que serve de base para uma operação saudável, justa
            e eficiente.
          </motion.p>

          {/* Botões de Ação */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto"
          >
            <Button
              variant="primary"
              icon={ArrowRight}
              className="w-full sm:w-auto h-12 text-base"
              onClick={handleScrollToContact}
            >
              Fale com um Especialista
            </Button>
            <Button
              variant="secondary"
              className="w-full sm:w-auto h-12 text-base"
              onClick={handleScrollToDemo}
            >
              Veja Demo Interativa
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
