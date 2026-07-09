import React from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'

import heroVideoMobile from '../../assets/herosection-home-mobile-vd.mp4'
import heroVideoDesktop from '../../assets/banner-video-herov2.webm'
import logoFixyouBranca from '../../assets/logo fixyou branca 1.png'

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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
      stiffness: 85,
      damping: 16,
    },
  },
}

/**
 * <LPHero /> — Hero da Landing Page de conversão.
 *
 * Isolamento de camadas: os vídeos são `absolute` (z-0) e NUNCA dividem espaço
 * flex com o texto; o conteúdo flutua por cima (z-10) com largura travada em
 * max-w-[650px] (valor arbitrário — evita o token de spacing que colapsa as
 * classes max-w-sm/md/lg/xl neste projeto). Sem CSS mask: o gradiente já é
 * nativo do arquivo de vídeo.
 */
export function LPHero() {
  const handleScrollToContact = () => {
    const footerEl = document.getElementById('contato')
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative w-full min-h-screen bg-[#184755] flex items-center overflow-hidden">
      <video
        className="block lg:hidden absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        src={heroVideoMobile}
        autoPlay
        loop
        muted
        playsInline
      />

      <video
        className="hidden lg:block absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        src={heroVideoDesktop}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="relative z-10 container mx-auto px-6 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[650px] shrink-0 block text-left"
        >
          <motion.img
            variants={itemVariants}
            src={logoFixyouBranca}
            alt="FixYou"
            className="h-10 lg:h-12 w-auto object-contain block mb-10 select-none pointer-events-none"
          />

          <motion.h1 variants={itemVariants} className="font-serif font-bold leading-[1.1] mb-6">
            <span className="block text-white text-[32px] lg:text-[40px] mb-3">
              A Governança aplicada onde importa:
            </span>
            <span className="block text-accent text-5xl lg:text-7xl">Gestão de Pessoas</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="w-[74px] h-[4px] bg-accent mb-6 rounded-full"
          />

          <motion.p
            variants={itemVariants}
            className="font-sans text-white/90 text-lg lg:text-xl max-w-[32rem] mb-8"
          >
            FixYou: Software de Gestão de Pessoas para quem quer a Excelência.
          </motion.p>

          <motion.div variants={itemVariants}>
            <Button
              variant="primary"
              icon={ArrowRight}
              className="w-full sm:w-auto h-12 text-base"
              onClick={handleScrollToContact}
            >
              Quero conhecer o FixYou
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default LPHero
