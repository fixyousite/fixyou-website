import React from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'

import vdHeroModulos from '../../assets/vd-hero-modulos.mp4'

// Variantes de animação Framer Motion com Spring Physics
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.15,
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

export function ModulesHero() {
  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-screen bg-[#184755] flex flex-col lg:block overflow-hidden">

      {/* ===== VÍDEO DE FUNDO ===== */}
      {/* CORREÇÃO APLICADA: lg:h-full e lg:inset-y-0 garantem 100% da altura no desktop. lg:right-0 e lg:w-[60%] jogam o vídeo todo pra direita */}
      <div className="relative w-full h-[50vh] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[60%] lg:h-full z-0 shrink-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center z-0 select-none pointer-events-none lg:[mask-image:linear-gradient(to_right,transparent_0%,black_25%)]"
        >
          <source src={vdHeroModulos} type="video/mp4" />
        </video>

        {/* Overlay Mobile (Fade suave na base do vídeo) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#184755] via-[#184755]/50 to-transparent lg:hidden z-10 pointer-events-none"></div>
      </div>

      {/* ===== CONTEÚDO (TEXTOS + BOTÕES) ===== */}
      <div className="relative z-20 flex flex-col justify-start px-6 pt-4 pb-16 lg:absolute lg:inset-0 lg:flex lg:items-start lg:justify-center lg:pt-28 lg:pb-16">
        <div className="container mx-auto w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start text-left max-w-2xl md:max-w-3xl"
          >
            {/* Título Principal */}
            <motion.h1
              variants={itemVariants}
              className="font-serif font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.15] tracking-tight max-w-3xl"
            >
              Três módulos. Uma plataforma. <br />
              <span className="text-accent">Operação completa.</span>
            </motion.h1>

            {/* Divisor de Assinatura */}
            <motion.div variants={itemVariants} className="my-6">
              <div className="w-[74px] h-[6px] bg-accent rounded-full shrink-0" />
            </motion.div>

            {/* Botões de Ação */}
            <motion.div variants={itemVariants} className="mt-4 w-full sm:w-auto">
              <Button
                variant="primary"
                icon={ArrowRight}
                className="w-full sm:w-auto h-12 text-base"
                onClick={() => {
                  const footerEl = document.getElementById('contato')
                  if (footerEl) {
                    footerEl.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
              >
                Fale com um Especialista
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  )
}