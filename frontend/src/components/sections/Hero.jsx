import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'
import { Divider } from '../ui/divider'

// Importação dos assets de vídeo e imagem de fallback
import heroVideoDesktop from '../../assets/banner-video-hero.webm'
import heroVideoMobile from '../../assets/herosection-home-mobile-vd.mp4'
import fallbackHero from '../../assets/fallback-hero.webp'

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

/**
 * Seção <Hero />
 *
 * Desktop (lg+): Vídeo fullscreen absoluto com conteúdo flutuando sobre ele.
 * Mobile (<lg): Tela dividida em 2 blocos — vídeo no topo (50vh) com fade-out
 * para o fundo sólido, e conteúdo (textos + botões) na metade inferior com
 * fundo sólido #184755, garantindo legibilidade total.
 */
export function Hero() {
  const navigate = useNavigate()

  // Função para rolar suavemente até o rodapé de contato
  const handleScrollToContact = () => {
    const footerEl = document.getElementById('contato')
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative w-full min-h-screen lg:min-h-[800px] bg-surface-teal flex flex-col lg:block overflow-hidden">

      {/* ===== VÍDEO DE FUNDO ===== */}
      {/* Mobile: bloco em fluxo com h-[50vh]. Desktop: absolute fullscreen. */}
      <div className="relative h-[50vh] w-full shrink-0 lg:absolute lg:inset-0 lg:h-full lg:w-full z-0">

        {/* Vídeo Mobile (mp4, visível apenas em <lg) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={fallbackHero}
          className="absolute inset-0 w-full h-full object-cover object-[95%_center] z-0 select-none pointer-events-none lg:hidden"
        >
          <source src={heroVideoMobile} type="video/mp4" />
        </video>

        {/* Vídeo Desktop (webm, visível apenas em lg+) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={fallbackHero}
          className="absolute inset-0 w-full h-full object-cover object-[center_15%] md:object-[center_20%] lg:object-[center_25%] z-0 select-none pointer-events-none hidden lg:block"
        >
          <source src={heroVideoDesktop} type="video/webm" />
        </video>

        {/* Fade-out gradiente (Mobile only): transição suave do vídeo → fundo sólido */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface-teal lg:hidden z-10" />
      </div>

      {/* ===== CONTEÚDO (TEXTOS + BOTÕES) ===== */}
      {/* Mobile: em fluxo, flex-1 empurra até o fim. Desktop: absolute sobre o vídeo. */}
      <div className="relative z-20 flex-1 flex flex-col justify-start px-6 pt-8 pb-16 lg:absolute lg:inset-0 lg:flex lg:items-start lg:justify-center lg:pt-28 lg:pb-40 xl:pb-48">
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
              className="font-serif font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] tracking-tight max-w-3xl"
            >
              A Governança aplicada <br />
              onde importa: <br />
              <span className="text-accent">Gestão de Pessoas.</span>
            </motion.h1>

            {/* Divisor de Assinatura (Incluído na cascata de animação) */}
            <motion.div variants={itemVariants} className="my-6">
              <Divider />
            </motion.div>

            {/* Descrição Auxiliar */}
            <motion.p
              variants={itemVariants}
              className="font-sans font-normal text-white/95 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl"
            >
              FixYou: Software que integra Gestão de Escala, Presença e Pagamentos.
              Gere a Antecipação Financeira e possui soluções de Valorização Humana,
              apoiando uma operação saudável, justa e eficiente.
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
                onClick={() => navigate('/o-fixyou#demo-interativa')}
              >
                Veja Demo Interativa
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
