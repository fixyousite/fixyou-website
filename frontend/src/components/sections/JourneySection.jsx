import React, { useState } from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { AccordionItem } from '../ui/accordion'

import comoFuncionaFixyou from '../../assets/como-funciona-fixyou.png'

// Componentes funcionais de SVG para os ícones da Jornada
const IconInstituicao = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M17 11V3H7V7H3V21H11V17H13V21H21V11H17ZM7 19H5V17H7V19ZM7 15H5V13H7V15ZM7 11H5V9H7V11ZM11 15H9V13H11V15ZM11 11H9V9H11V11ZM11 7H9V5H11V7ZM15 15H13V13H15V15ZM15 11H13V9H15V11ZM15 7H13V5H15V7ZM19 19H17V17H19V19ZM19 15H17V13H19V15Z"
      fill="currentColor"
    />
  </svg>
)

const IconProfissionais = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M16.6699 13.13C18.0399 14.06 18.9999 15.32 18.9999 17V20H22.9999V17C22.9999 14.82 19.4299 13.53 16.6699 13.13Z"
      fill="currentColor"
    />
    <path
      d="M14.9999 12C17.2099 12 18.9999 10.21 18.9999 8C18.9999 5.79 17.2099 4 14.9999 4C14.5299 4 14.0899 4.1 13.6699 4.24C14.4999 5.27 14.9999 6.58 14.9999 8C14.9999 9.42 14.4999 10.73 13.6699 11.76C14.0899 11.9 14.5299 12 14.9999 12Z"
      fill="currentColor"
    />
    <path
      d="M9 12C11.21 12 13 10.21 13 8C13 5.79 11.21 4 9 4C6.79 4 5 5.79 5 8C5 10.21 6.79 12 9 12ZM9 6C10.1 6 11 6.9 11 8C11 9.1 10.1 10 9 10C7.9 10 7 9.1 7 8C7 6.9 7.9 6 9 6Z"
      fill="currentColor"
    />
    <path
      d="M9 13C6.33 13 1 14.34 1 17V20H17V17C17 14.34 11.67 13 9 13ZM15 18H3V17.01C3.2 16.29 6.3 15 9 15C11.7 15 14.8 16.29 15 17V18Z"
      fill="currentColor"
    />
  </svg>
)

const IconPlano = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M22.47 5.2C22 4.96 21.51 4.76 21 4.59V16.62C19.86 16.21 18.69 16 17.5 16C15.6 16 13.72 16.54 12 17.58V5.48C10.38 4.55 8.51 4 6.5 4C4.71 4 3.02 4.44 1.53 5.2C1.2 5.36 1 5.71 1 6.08V18.16C1 18.74 1.47 19.15 2 19.15C2.16 19.15 2.32 19.11 2.48 19.03C3.69 18.4 5.05 18 6.5 18C8.57 18 10.48 18.82 12 20C13.52 18.82 15.43 18 17.5 18C18.95 18 20.31 18.4 21.52 19.04C21.68 19.12 21.84 19.16 22 19.16C22.52 19.16 23 18.75 23 18.17V6.08C23 5.71 22.8 5.36 22.47 5.2ZM10 16.62C8.86 16.21 7.69 16 6.5 16C5.31 16 4.14 16.21 3 16.62V6.71C4.11 6.24 5.28 6 6.5 6C7.7 6 8.89 6.25 10 6.72V16.62ZM19 0.5L14 5.5V15L19 10.5V0.5Z"
      fill="currentColor"
    />
  </svg>
)

const IconMatriz = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M19.2 4.01923H18.3V2.20105H16.5V4.01923H7.5V2.20105H5.7V4.01923H4.8C3.81 4.01923 3 4.83741 3 5.83741V20.3829C3 21.3829 3.81 22.201 4.8 22.201H19.2C20.19 22.201 21 21.3829 21 20.3829V5.83741C21 4.83741 20.19 4.01923 19.2 4.01923ZM19.2 20.3829H4.8V10.3829H19.2V20.3829ZM19.2 8.56469H4.8V5.83741H19.2V8.56469Z"
      fill="currentColor"
    />
  </svg>
)

const IconPublicada = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M8 14C7.71667 14 7.479 13.904 7.287 13.712C7.09567 13.5207 7 13.2833 7 13C7 12.7167 7.09567 12.479 7.287 12.287C7.479 12.0957 7.71667 12 8 12C8.28333 12 8.521 12.0957 8.713 12.287C8.90433 12.479 9 12.7167 9 13C9 13.2833 8.90433 13.5207 8.713 13.712C8.521 13.904 8.28333 14 8 14ZM12 14C11.7167 14 11.4793 13.904 11.288 13.712C11.096 13.5207 11 13.2833 11 13C11 12.7167 11.096 12.479 11.288 12.287C11.4793 12.0957 11.7167 12 12 12C12.2833 12 12.521 12.0957 12.713 12.287C12.9043 12.479 13 12.7167 13 13C13 13.2833 12.9043 13.5207 12.713 13.712C12.521 13.904 12.2833 14 12 14ZM16 14C15.7167 14 15.4793 13.904 15.288 13.712C15.096 13.5207 15 13.2833 15 13C15 12.7167 15.096 12.479 15.288 12.287C15.4793 12.0957 15.7167 12 16 12C16.2833 12 16.5207 12.0957 16.712 12.287C16.904 12.479 17 12.7167 17 13C17 13.2833 16.904 13.5207 16.712 13.712C16.5207 13.904 16.2833 14 16 14ZM5 22C4.45 22 3.979 21.8043 3.587 21.413C3.19567 21.021 3 20.55 3 20V6C3 5.45 3.19567 4.97933 3.587 4.588C3.979 4.196 4.45 4 5 4H6V2H8V4H16V2H18V4H19C19.55 4 20.021 4.196 20.413 4.588C20.8043 4.97933 21 5.45 21 6V20C21 20.55 20.8043 21.021 20.413 21.413C20.021 21.8043 19.55 22 19 22H5ZM5 20H19V10H5V20ZM5 8H19V6H5V8Z"
      fill="currentColor"
    />
  </svg>
)

const IconMapa = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M9 17H7V10H9V17ZM13 17H11V7H13V17ZM17 17H15V13H17V17ZM19 19H5V5H19V19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z"
      fill="currentColor"
    />
  </svg>
)

// Passos da jornada do gestor baseados no design com ícones SVG mapeados
const JOURNEY_STEPS = [
  {
    title: 'Instituição',
    content:
      'Define Unidades, Departamentos e Setores. Configura vínculos de gestores. Define as datas de ciclo de presença, financeiro e congelamento dos registros.',
    icon: <IconInstituicao />,
  },
  {
    title: 'Profissionais',
    content:
      'Cadastros pessoais, profissionais, financeiros, qualificações, preferências e vínculos de cada profissional.',
    icon: <IconProfissionais />,
  },
  {
    title: 'Plano Operativo',
    content:
      'Define as posições por setor — quantitativo (ideal e mínimo) e qualitativo (função, horário, requisitos…).',
    icon: <IconPlano />,
  },
  {
    title: 'Escala Matriz',
    content:
      'Algoritmos Inteligentes sugerem alocações cruzando qualificações e preferências.',
    icon: <IconMatriz />,
  },
  {
    title: 'Escala Publicada',
    content:
      'Visualiza em tempo real como os profissionais estão vendo as escalas. Acompanha trocas e doações.',
    icon: <IconPublicada />,
  },
  {
    title: 'Mapa de Situação',
    content:
      'Visão em tempo real da Operação por Unidade, Departamento e Setor. Proporciona alertas e ações ágeis.',
    icon: <IconMapa />,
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

// Animação independente para a imagem da esquerda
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
 * Seção <JourneySection />
 * 
 * Renderiza o fluxo de etapas da Jornada do Gestor.
 * Desktop (lg+): Layout de duas colunas (Imagem à esquerda, acordeões à direita).
 * Mobile (<lg): Layout empilhado em uma coluna.
 * pt-0 para manter a proximidade com a seção superior.
 */
export function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0)

  const handleToggle = (idx) => {
    setActiveIdx(activeIdx === idx ? null : idx)
  }

  return (
    <section className="w-full pt-0 pb-20 lg:pb-24 bg-white">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-12 lg:gap-20 items-start w-full">
        
        {/* Coluna da Esquerda (Imagem do menu lateral - sem esticar) */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="shrink-0 flex-none flex items-center justify-center lg:sticky lg:top-28"
        >
          <img
            src={comoFuncionaFixyou}
            alt="Menu do Gestor FixYou"
            className="w-auto h-auto max-w-full rounded-2xl object-contain shadow-lg"
          />
        </motion.div>

        {/* Coluna da Direita (Conteúdo e Accordions - expandindo horizontalmente) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start flex-1 w-full text-left"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>COMO FUNCIONA — O MENU DO GESTOR</EyebrowLabel>
          </motion.div>

          {/* Título Principal */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.2] text-ink"
          >
            Uma <span className="text-accent">jornada clara</span> do início ao fim da operação:
          </motion.h2>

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
            {JOURNEY_STEPS.map((step, idx) => (
              <AccordionItem
                key={idx}
                title={step.title}
                icon={step.icon}
                isOpen={activeIdx === idx}
                onClick={() => handleToggle(idx)}
              >
                {step.content}
              </AccordionItem>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}

