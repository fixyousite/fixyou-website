import React from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { Button } from '../ui/button'

import m33QuemsomosVd from '../../assets/m33-quemsomos-vd.mp4'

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

// Animação independente para o vídeo da direita
const videoVariants = {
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
 * Seção <AboutGroup />
 * 
 * Apresenta o M33 Group institucionalmente.
 * Grid 50/50: Textos e CTA à esquerda, vídeo em loop infinito (autoplay/muted) à direita.
 * Possui ID 'm33-group' para ancoragem de rolagem suave.
 */
export function AboutGroup() {
  return (
    <section id="m33-group" className="w-full py-20 lg:py-[100px] bg-white scroll-mt-20">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Coluna da Esquerda (Textos e Botão) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start w-full text-left order-2 lg:order-1"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>M33 GROUP</EyebrowLabel>
          </motion.div>

          {/* Título Principal */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.2] text-ink"
          >
            Por que o M33 Group?
          </motion.h2>

          {/* Divisor dourado */}
          <motion.div
            variants={itemVariants}
            className="w-[74px] h-[6px] bg-accent rounded-full my-6 shrink-0"
          />

          {/* Parágrafos explicativos */}
          <motion.div
            variants={itemVariants}
            className="font-sans text-base text-body space-y-4"
          >
            <p>
              Entendemos que excelência operacional e desenvolvimento humano não são opostos – são
              complementares.
            </p>
            <p>
              Transformamos organizações através de liderança, inovação e resultados mensuráveis.
            </p>
            <p>
              Nosso objetivo é transformar organizações para que o trabalho seja eficiente, justo e
              sustentável.
            </p>
          </motion.div>

          {/* Botão de Ação */}
          <motion.div variants={itemVariants} className="mt-8 w-full sm:w-auto">
            <Button
              variant="primary"
              className="w-full sm:w-auto h-12 text-base"
              onClick={() => {
                const footerEl = document.getElementById('contato')
                if (footerEl) {
                  footerEl.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              Acessar Plataforma &rarr;
            </Button>
          </motion.div>
        </motion.div>

        {/* Coluna da Direita (Vídeo em Loop Nativo) */}
        <motion.div
          variants={videoVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="h-full flex items-center justify-center order-1 lg:order-2"
        >
          <video
            src={m33QuemsomosVd}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto max-h-[800px] object-cover rounded-2xl shadow-xl border border-gray-100"
          />
        </motion.div>

      </div>
    </section>
  )
}
