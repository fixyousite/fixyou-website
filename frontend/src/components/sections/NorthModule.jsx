import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { Button } from '../ui/button'
import { ChecklistItem } from '../ui/checklist-item'
import { ArrowRight } from 'lucide-react'

// Importando as 4 fatias de tela contínuas do módulo North
import telanorth01 from '../../assets/telanorth01.png'
import telanorth02 from '../../assets/telanorth02.png'
import telanorth03 from '../../assets/telanorth03.png'
import telanorth04 from '../../assets/telanorth04.png'

const NORTH_SCREENS = [
  telanorth01,
  telanorth02,
  telanorth03,
  telanorth04
]

// Duplicamos o array para criar o efeito de loop infinito sem quebras visuais
const MARQUEE_SCREENS = [...NORTH_SCREENS, ...NORTH_SCREENS]

// Lista de Features do Módulo North
const NORTH_FEATURES = [
  'Pagamentos fixos e variáveis ligados ao Plano Operativo',
  'Regras Financeiras para contratos CLT, PJ, Societário e Outros',
  'Gestão interna da Operação de Antecipação financeira ou delegada a parceiros',
  'Relatórios Financeiros',
  'Inteligência, segurança e compliance',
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

/**
 * Seção <NorthModule /> — FixYou NORTH
 * 
 * Grid com conteúdo à esquerda (com textos e lista claros sobre fundo escuro #184755),
 * e à direita o marquee infinito das interfaces do módulo North com drag-to-scroll e respiro de 16px.
 */
export function NorthModule({ onCompareClick }) {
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

    const scrollSpeed = 0.8 // pixels por frame para rotação fluida idêntica à do AppDownload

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
    <section id="north" className="relative w-full py-20 lg:py-[100px] bg-[#184755] overflow-hidden lg:min-h-[600px] xl:min-h-[700px]">
      
      {/* Glow de Luz de Fundo atrás do celular */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-white opacity-[0.04] blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Coluna da Esquerda (Textos e Lista) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start w-full text-left relative z-20"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>O NORTE</EyebrowLabel>
          </motion.div>

          {/* Título Principal */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.2] text-white"
          >
            FixYou NORTH
          </motion.h2>

          {/* Subtítulo */}
          <motion.p
            variants={itemVariants}
            className="mt-2 font-sans font-medium text-white/80 text-lg"
          >
            O Norte Financeiro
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
            {NORTH_FEATURES.map((feature, idx) => (
              <ChecklistItem key={idx} className="group">
                <span className="text-white/90 group-hover:text-white">
                  {feature}
                </span>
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

        {/* Coluna da Direita (Marquee infinito das interfaces com respiro, maior escala e drag-to-scroll) */}
        <div 
          ref={containerRef}
          className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] flex items-center overflow-x-auto overflow-y-hidden select-none cursor-grab active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] z-20 no-scrollbar"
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
                  alt={`North Screen Slice ${index + 1}`}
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
