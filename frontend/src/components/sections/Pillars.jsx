import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { SectionTab } from '../ui/section-tab'
import { CarouselDots } from '../ui/carousel-dots'
import { GlassCard } from '../ui/glass-card'
import { Hat } from '../ui/hat'

// Importações dos assets de imagens dos pilares
import pilar1 from '../../assets/pilar01.png'
import pilar2 from '../../assets/pilar02.png'
import pilar3 from '../../assets/pilar03.png'

// Dados completos dos pilares extraídos do Figma
const PILLARS_DATA = [
  {
    id: 'pilar-1',
    tabTitle: 'Plano Operativo',
    tabSubtitle: 'PILAR 01',
    backgroundImage: pilar1,
    title: <>Plano Operativo: A Eficiência <br className="hidden sm:block" /> que Otimiza Operações</>,
    cards: [
      {
        eyebrow: 'O QUE É',
        description: 'Desenho das posições necessárias para que a Operação funcione de maneira segura e eficiente. Gestão de Presença, Escala e Profissionais.'
      },
      {
        eyebrow: 'OBJETIVO',
        description: 'Organizar os postos de trabalho para garantir que as pessoas certas estejam no local certo, na hora certa, de forma justa e eficiente.'
      },
      {
        eyebrow: 'DIFERENCIAL',
        description: 'O Mapa de Situação proporciona ao Gestor a visão da sua Operação, auxiliando a tomada de decisão - pessoas e posições - em tempo real.'
      }
    ]
  },
  {
    id: 'pilar-2',
    tabTitle: 'Soluções Financeira Inteligente',
    tabSubtitle: 'PILAR 02',
    backgroundImage: pilar2,
    title: 'Solução Financeira Inteligente: Flexibilidade e Controle ao seu Alcance',
    cards: [
      {
        eyebrow: 'O QUE É',
        description: 'Ferramenta para otimizar a gestão financeira ligada às pessoas, com antecipação de recebíveis do profissional.'
      },
      {
        eyebrow: 'DIFERENCIAL',
        description: 'O Software dá autonomia para a Instituição decidir se realiza a operação de antecipação internamente ou delega para parceiros.'
      },
      {
        eyebrow: 'IMPACTO',
        description: 'Respeita a autonomia, a LGPD e a transparência. Impacto positivo no fluxo de caixa. Auxilia na retenção de talentos.'
      }
    ]
  },
  {
    id: 'pilar-3',
    tabTitle: 'Valorização Humana',
    tabSubtitle: 'PILAR 03',
    backgroundImage: pilar3,
    title: 'Valorização Humana: Respeitando as normas e valorizando a vida!',
    cards: [
      {
        eyebrow: 'O QUE É',
        description: 'Foco no desenvolvimento integral. Valoriza preferências, qualificações, saúde mental e adequação à NR-1.'
      },
      {
        eyebrow: 'DIFERENCIAL',
        description: 'Algoritmos Inteligentes alinham as preferências do profissional com as do gestor, integrando-as ao Plano Operativo.'
      },
      {
        eyebrow: 'IMPACTO',
        description: 'Reduz turnover, absenteísmo e afastamentos. Promove conformidade com a NR-1. Valoriza a vida.'
      }
    ]
  }
]

// Variantes de animação do bloco de conteúdo
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 15,
    },
  },
}

const cardsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.25,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 14,
    },
  },
}

/**
 * Seção de Pilares (Pillars)
 * 
 * Exibe as três soluções/pilares estratégicos do FixYou.
 * Apresenta navegação por abas com sobreposição (-mt) em relação ao Hero,
 * carrossel interno com dots, troca suave de imagem de fundo em crossfade (z-0)
 * e grid inferior responsivo com efeito glassmorphic (GlassCard).
 */
export function Pillars() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-start bg-black text-white pb-20 pt-8 z-20">
      
      {/* Imagem de Fundo Dinâmica com Crossfade Animado */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden bg-black">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={activeTab}
            src={PILLARS_DATA[activeTab].backgroundImage}
            alt=""
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 0.55, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        {/* Gradiente de overlay para garantir legibilidade de texto */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/45 to-black/90 z-10" />
      </div>

      {/* Abas de Navegação Superiores (Overlap no topo em relação ao Hero) */}
      <div className="relative z-30 -mt-20 md:-mt-24 w-full mb-12 md:mb-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          {PILLARS_DATA.map((pilar, index) => (
            <SectionTab
              key={pilar.id}
              eyebrow={pilar.tabSubtitle}
              title={pilar.tabTitle}
              active={activeTab === index}
              onClick={() => setActiveTab(index)}
              className="w-full"
            />
          ))}
        </div>
      </div>

      {/* Container de Conteúdo Alinhado ao Grid Global (Sem restrição de max-w-4xl - alinhado ao final) */}
      <div className="relative z-20 w-full flex-grow flex flex-col justify-end container mx-auto px-6 pb-12">
        
        {/* Bloco de Informações Central */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={containerVariants}
            className="w-full flex flex-col justify-end"
          >
            {/* Bloco Superior: Título + Dots */}
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between w-full pb-8 md:pb-12 gap-6 mt-12">
              <div className="flex flex-col gap-6 items-start max-w-4xl">
                <motion.div variants={itemVariants}>
                  <Hat>{PILLARS_DATA[activeTab].tabSubtitle}</Hat>
                </motion.div>
                <motion.h2
                  variants={itemVariants}
                  className="font-serif font-normal text-white text-3xl sm:text-4xl md:text-5xl lg:text-[48px] leading-[1.1] tracking-tight"
                >
                  {PILLARS_DATA[activeTab].title}
                </motion.h2>
              </div>
              <motion.div variants={itemVariants} className="shrink-0 pb-2 md:pb-4">
                <CarouselDots
                  total={PILLARS_DATA.length}
                  activeIndex={activeTab}
                  onDotClick={setActiveTab}
                />
              </motion.div>
            </div>

            {/* Grid Bento / Glass Cards na base */}
            <motion.div
              variants={cardsContainerVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
            >
              {PILLARS_DATA[activeTab].cards.map((card, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  className="flex"
                >
                  <GlassCard
                    eyebrow={card.eyebrow}
                    description={card.description}
                    className="h-full"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
        
      </div>

    </section>
  )
}
