import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { AppStoreBadge } from '../ui/app-store-badge'
import { EyebrowLabel } from '../ui/eyebrow-label'

// Importando as 7 fatias da tela contínua
import tela01 from '../../assets/tela01.png'
import tela02 from '../../assets/tela02.png'
import tela03 from '../../assets/tela03.png'
import tela04 from '../../assets/tela04.png'
import tela05 from '../../assets/tela05.png'
import tela06 from '../../assets/tela06.png'
import tela07 from '../../assets/tela07.png'

const APP_SCREENS = [
  tela01,
  tela02,
  tela03,
  tela04,
  tela05,
  tela06,
  tela07
]

// Duplicamos o array para criar o efeito de loop infinito sem quebras visuais
const MARQUEE_SCREENS = [...APP_SCREENS, ...APP_SCREENS]

// Animação do bloco de textos vindo da esquerda
const textVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 80, damping: 15 },
  },
}

/**
 * Seção de Download do App (AppDownload)
 *
 * Exibe à esquerda os badges de download e textos informativos, e à direita
 * uma galeria infinita (marquee) contendo mockups fatiados e colados com 16px de respiro.
 * Oferece rotação rápida por requestAnimationFrame, pausa no hover e drag-to-scroll.
 */
export function AppDownload() {
  const containerRef = useRef(null)
  const [isPaused, setIsPaused] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeftState, setScrollLeftState] = useState(0)

  // Autoplay da linha do tempo (alterna a cada frame para evitar saltos ou piscadas)
  useEffect(() => {
    let animationFrameId
    const container = containerRef.current
    if (!container) return

    const scrollSpeed = 0.8 // pixels por frame para rotação rápida e fluida

    const updateScroll = () => {
      if (!isPaused && !isDragging) {
        let newScrollLeft = container.scrollLeft + scrollSpeed
        const halfWidth = container.scrollWidth / 2
        if (halfWidth > 0) {
          newScrollLeft = newScrollLeft % halfWidth
          container.scrollLeft = newScrollLeft
        }
      }
      animationFrameId = requestAnimationFrame(updateScroll)
    }

    animationFrameId = requestAnimationFrame(updateScroll)
    return () => cancelAnimationFrame(animationFrameId)
  }, [isPaused, isDragging])

  // Handlers para o arrastar com o mouse (Drag-to-Scroll)
  const handleMouseDown = (e) => {
    setIsDragging(true)
    setIsPaused(true)
    setStartX(e.pageX - containerRef.current.offsetLeft)
    setScrollLeftState(containerRef.current.scrollLeft)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setIsPaused(false)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
    setIsPaused(false)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - containerRef.current.offsetLeft
    const walk = (x - startX) * 1.5 // Ajuste de sensibilidade
    let newScrollLeft = scrollLeftState - walk

    const halfWidth = containerRef.current.scrollWidth / 2
    if (halfWidth > 0) {
      newScrollLeft = ((newScrollLeft % halfWidth) + halfWidth) % halfWidth
      containerRef.current.scrollLeft = newScrollLeft
    }
  }

  return (
    <section
      className="relative w-full min-h-[600px] text-white lg:min-h-[660px] xl:min-h-[780px] overflow-hidden"
      style={{
        background:
          'radial-gradient(57.93% 57.93% at 50% -9.8%, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.00) 100%), #184755',
      }}
    >
      <div className="container mx-auto px-6 py-16 lg:py-0 flex flex-col lg:flex-row gap-12 lg:gap-8 items-center lg:min-h-[660px] xl:min-h-[780px] w-full">

        {/* Coluna da Esquerda (Textos e Badges de download) */}
        <div className="w-full lg:w-1/2 flex flex-col items-start justify-center">
          <div className="relative z-20 flex max-w-[540px] flex-col items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="mb-4"
            >
              <EyebrowLabel>Baixe nosso app agora</EyebrowLabel>
            </motion.div>

            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="font-serif text-4xl font-bold leading-[1.2] md:text-5xl"
            >
              Tenha gestão eficiente <br />{' '}
              <span className="text-accent">na palma da sua mão.</span>
            </motion.h2>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="my-6 h-[6px] w-[74px] rounded-full bg-accent"
            />

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="max-w-[440px] text-white/80"
            >
              Baixe o app FixYou e esteja sempre atualizado com o que acontece com
              a sua empresa.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="mt-8 flex flex-col gap-7"
            >
              {/* App (Profissional) — Apple Store + Google Play */}
              <div>
                <span className="mb-3 block text-xs font-semibold uppercase tracking-wider text-white/50">
                  App para o profissional
                </span>
                <div className="flex origin-left scale-110 flex-wrap gap-4 sm:scale-125">
                  <AppStoreBadge
                    store="apple"
                    href="https://apps.apple.com/br/app/fixyou/id6749551180"
                  />
                  <AppStoreBadge
                    store="google"
                    href="https://play.google.com/store/apps/details?id=com.fcamara.fixyou&hl=pt_BR"
                  />
                </div>
              </div>

              {/* Versão Web (Gestor) — acesso pelo navegador */}
              <div>
                <span className="mb-3 block text-xs font-semibold uppercase tracking-wider text-white/50">
                  Versão web para o gestor
                </span>
                <div className="flex origin-left scale-110 flex-wrap gap-4 sm:scale-125">
                  <AppStoreBadge store="web" href="https://fixyou.tech/" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Coluna da Direita (Marquee infinito das interfaces com respiro, maior escala e drag-to-scroll) */}
        <div
          ref={containerRef}
          className="relative w-full lg:w-1/2 h-[500px] md:h-[600px] lg:h-[700px] flex items-center overflow-x-auto overflow-y-hidden select-none cursor-grab active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] z-20 no-scrollbar"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsPaused(true)}
        >
          {/* Style tag para esconder Webkit scrollbars no container */}
          <style dangerouslySetInnerHTML={{
            __html: `
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}} />

          <div
            className="flex w-max items-center"
            style={{ display: 'flex', flexFlow: 'row nowrap' }}
          >
            {MARQUEE_SCREENS.map((imgSrc, index) => (
              <div key={index} className="pr-4 shrink-0 flex-none">
                <img
                  src={imgSrc}
                  alt={`App Screen Slice ${index + 1}`}
                  className="h-[450px] md:h-[550px] lg:h-[650px] w-auto object-cover pointer-events-none select-none"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
