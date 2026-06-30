import React from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'

// Importação das 5 imagens ODS
import odsBemEstar from '../../assets/bem-estar.png'
import odsCrescimento from '../../assets/crescimento.png'
import odsConsumo from '../../assets/consumo.png'
import odsPaz from '../../assets/paz.png'
import odsParcerias from '../../assets/parcerias.png'

// Array na ordem estrita do design
const ODS_IMAGES = [
  { src: odsBemEstar, alt: 'ODS 3 — Saúde e Bem-Estar' },
  { src: odsCrescimento, alt: 'ODS 8 — Trabalho Decente e Crescimento Econômico' },
  { src: odsConsumo, alt: 'ODS 12 — Consumo e Produção Responsáveis' },
  { src: odsPaz, alt: 'ODS 16 — Paz, Justiça e Instituições Eficazes' },
  { src: odsParcerias, alt: 'ODS 17 — Parcerias e Meios de Implementação' },
]

// Variantes do cabeçalho
const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 18 },
  },
}

// Variantes do grid com stagger
const gridVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
}

// Variante individual de cada imagem
const imageVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 70, damping: 16 },
  },
}

/**
 * Seção OdsSection — "Compromisso com o Desenvolvimento Sustentável"
 *
 * Fundo claro com cabeçalho centralizado (eyebrow + título serifado + subtítulo)
 * e grid de 5 imagens ODS lado a lado com animação em cascata.
 */
export function OdsSection() {
  return (
    <section className="w-full bg-white py-20 lg:py-24">
      <div className="container mx-auto px-6">

        {/* Cabeçalho */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <EyebrowLabel>ESG & ODS</EyebrowLabel>

          <h2 className="mt-4 font-serif font-semibold text-3xl md:text-4xl lg:text-[48px] leading-[1.2] text-ink">
            Compromisso com o{' '}
            <br className="hidden sm:block" />
            <span className="text-accent">Desenvolvimento Sustentável</span>
          </h2>

          <p className="mt-6 font-sans text-base text-ink/80 leading-relaxed">
            O FixYou nasce alinhado aos Objetivos de Desenvolvimento Sustentável da ONU.
          </p>
        </motion.div>

        {/* Imagens ODS no tamanho original (179×178px) */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-wrap justify-center items-center gap-6 lg:gap-8"
        >
          {ODS_IMAGES.map((ods, index) => (
            <motion.div
              key={index}
              variants={imageVariants}
              className="flex items-center justify-center"
            >
              <img
                src={ods.src}
                alt={ods.alt}
                width={179}
                height={178}
                className="w-[179px] h-[178px] object-contain hover:scale-105 transition-transform duration-300"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
