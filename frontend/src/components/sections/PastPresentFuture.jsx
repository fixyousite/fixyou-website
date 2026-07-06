import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { AccordionItem } from '../ui/accordion'
import { Button } from '../ui/button'

import passadoImg from '../../assets/passado.png'
import presenteImg from '../../assets/presente.png'
import futuroImg from '../../assets/futuro.png'

// Componentes funcionais de SVG para os ícones
const IconPassado = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 21C9.7 21 7.69583 20.2375 5.9875 18.7125C4.27917 17.1875 3.3 15.2833 3.05 13H5.1C5.33333 14.7333 6.10417 16.1667 7.4125 17.3C8.72083 18.4333 10.25 19 12 19C13.95 19 15.6042 18.3208 16.9625 16.9625C18.3208 15.6042 19 13.95 19 12C19 10.05 18.3208 8.39583 16.9625 7.0375C15.6042 5.67917 13.95 5 12 5C10.85 5 9.775 5.26667 8.775 5.8C7.775 6.33333 6.93333 7.06667 6.25 8H9V10H3V4H5V6.35C5.85 5.28333 6.8875 4.45833 8.1125 3.875C9.3375 3.29167 10.6333 3 12 3C13.25 3 14.4208 3.2375 15.5125 3.7125C16.6042 4.1875 17.5542 4.82917 18.3625 5.6375C19.1708 6.44583 19.8125 7.39583 20.2875 8.4875C20.7625 9.57917 21 10.75 21 12C21 13.25 20.7625 14.4208 20.2875 15.5125C19.8125 16.6042 19.1708 17.5542 18.3625 18.3625C17.5542 19.1708 16.6042 19.8125 15.5125 20.2875C14.4208 20.7625 13.25 21 12 21ZM14.8 16.2L11 12.4V7H13V11.6L16.2 14.8L14.8 16.2Z"
      fill="currentColor"
    />
  </svg>
)

const IconPresente = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M10.9496 16.55L16.5996 10.9L15.1746 9.47498L10.9496 13.7L8.82461 11.575L7.39961 13L10.9496 16.55ZM8.48711 21.2875C7.39544 20.8125 6.44544 20.1708 5.63711 19.3625C4.82878 18.5541 4.18711 17.6041 3.71211 16.5125C3.23711 15.4208 2.99961 14.25 2.99961 13C2.99961 11.75 3.23711 10.5791 3.71211 9.48748C4.18711 8.39581 4.82878 7.44581 5.63711 6.63748C6.44544 5.82914 7.39544 5.18748 8.48711 4.71248C9.57878 4.23748 10.7496 3.99998 11.9996 3.99998C13.2496 3.99998 14.4204 4.23748 15.5121 4.71248C16.6038 5.18748 17.5538 5.82914 18.3621 6.63748C19.1704 7.44581 19.8121 8.39581 20.2871 9.48748C20.7621 10.5791 20.9996 11.75 20.9996 13C20.9996 14.25 20.7621 15.4208 20.2871 16.5125C19.8121 17.6041 19.1704 18.5541 18.3621 19.3625C17.5538 20.1708 16.6038 20.8125 15.5121 21.2875C14.4204 21.7625 13.2496 22 11.9996 22C10.7496 22 9.57878 21.7625 8.48711 21.2875ZM5.59961 2.34998L6.99961 3.74998L2.74961 7.99998L1.34961 6.59998L5.59961 2.34998ZM18.3996 2.34998L22.6496 6.59998L21.2496 7.99998L16.9996 3.74998L18.3996 2.34998ZM11.9996 20C13.9496 20 15.6038 19.3208 16.9621 17.9625C18.3204 16.6041 18.9996 14.95 18.9996 13C18.9996 11.05 18.3204 9.39581 16.9621 8.03748C15.6038 6.67914 13.9496 5.99998 11.9996 5.99998C10.0496 5.99998 8.39544 6.67914 7.03711 8.03748C5.67878 9.39581 4.99961 11.05 4.99961 13C4.99961 14.95 5.67878 16.6041 7.03711 17.9625C8.39544 19.3208 10.0496 20 11.9996 20Z"
      fill="currentColor"
    />
  </svg>
)

const IconFuturo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 21C10.75 21 9.57917 20.7625 8.4875 20.2875C7.39583 19.8125 6.44583 19.1708 5.6375 18.3625C4.82917 17.5542 4.1875 16.6042 3.7125 15.5125C3.2375 14.4208 3 13.25 3 12C3 10.75 3.2375 9.57917 3.7125 8.4875C4.1875 7.39583 4.82917 6.44583 5.6375 5.6375C6.44583 4.82917 7.39583 4.1875 8.4875 3.7125C9.57917 3.2375 10.75 3 12 3C13.3667 3 14.6625 3.29167 15.8875 3.875C17.1125 4.45833 18.15 5.28333 19 6.35V4H21V10H15V8H17.75C17.0667 7.06667 16.225 6.33333 15.225 5.8C14.225 5.26667 13.15 5 12 5C10.05 5 8.39583 5.67917 7.0375 7.0375C5.67917 8.39583 5 10.05 5 12C5 13.95 5.67917 15.6042 7.0375 16.9625C8.39583 18.3208 10.05 19 12 19C13.75 19 15.2792 18.4333 16.5875 17.3C17.8958 16.1667 18.6667 14.7333 18.9 13H20.95C20.7 15.2833 19.7208 17.1875 18.0125 18.7125C16.3042 20.2375 14.3 21 12 21ZM14.8 16.2L11 12.4V7H13V11.6L16.2 14.8L14.8 16.2Z"
      fill="currentColor"
    />
  </svg>
)

// Passos de gestão com ícones
const TIME_STEPS = [
  {
    title: 'Passado',
    icon: <IconPassado />,
    content: 'Pendências na Gestão da Presença · Qualificações para aprovação.',
    image: passadoImg,
  },
  {
    title: 'Presente',
    icon: <IconPresente />,
    content: 'Mapa de Situação · Aniversariantes do dia · Antecipação Financeira.',
    image: presenteImg,
  },
  {
    title: 'Futuro',
    icon: <IconFuturo />,
    content: 'Posições em aberto nas próximas 48h · Profissionais com mais de 44h semanais.',
    image: futuroImg,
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

// Animação independente para a imagem da direita
const imageVariants = {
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
 * Seção <PastPresentFuture />
 * 
 * Exibe o painel de visualização temporal do software.
 * Grid 50/50 Invertido: Textos e acordeões à esquerda, imagem à direita.
 * py-20 lg:py-24 com equilíbrio de proporções de imagem.
 * Possui autoplay de 5 segundos pausável no hover.
 */
export function PastPresentFuture() {
  const [activeTab, setActiveTab] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Autoplay da linha do tempo (alterna a cada 5 segundos)
  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % TIME_STEPS.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused])

  const handleScrollToContact = () => {
    const footerEl = document.getElementById('contato')
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      className="w-full py-20 lg:py-24 bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Coluna da Esquerda (Conteúdo e Accordions) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start w-full text-left order-2 lg:order-1"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>GESTÃO DO PASSADO, PRESENTE E FUTURO</EyebrowLabel>
          </motion.div>
 
          {/* Título Principal */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.2] text-ink"
          >
            Gestão do Passado, Presente e Futuro
          </motion.h2>
 
          {/* Parágrafo de Descrição */}
          <motion.p
            variants={itemVariants}
            className="mt-6 font-sans font-normal text-body text-base leading-relaxed"
          >
            Na aba Home do software, você acessa os principais cards e alertas para uma Operação
            Saudável.
          </motion.p>
 
          {/* Divisor dourado */}
          <motion.div
            variants={itemVariants}
            className="w-[74px] h-[6px] bg-accent rounded-full my-6 shrink-0"
          />
 
          {/* Lista de Acordeões */}
          <motion.div
            variants={itemVariants}
            className="w-full flex flex-col gap-3"
          >
            {TIME_STEPS.map((step, idx) => (
              <AccordionItem
                key={idx}
                title={step.title}
                icon={step.icon}
                isOpen={activeTab === idx}
                onClick={() => setActiveTab(idx)}
              >
                {step.content}
              </AccordionItem>
            ))}
          </motion.div>
 
          {/* Botão de Ação */}
          <motion.div variants={itemVariants} className="mt-8">
            <Button
              variant="primary"
              icon={ArrowRight}
              className="w-full sm:w-auto h-12 text-base"
              onClick={handleScrollToContact}
            >
              Fale com um Especialista
            </Button>
          </motion.div>
        </motion.div>

        {/* Coluna da Direita (Imagem 50/50 com centramento vertical e AnimatePresence) */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full h-full flex items-center justify-center lg:sticky lg:top-28 order-1 lg:order-2"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeTab}
              src={TIME_STEPS[activeTab].image}
              alt="Painel de Gestão FixYou"
              className="w-full h-auto max-h-[800px] object-contain rounded-2xl shadow-xl select-none pointer-events-none"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            />
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}
