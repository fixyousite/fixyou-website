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
 * Seção <AboutESG /> — ESG & ODS (Quem Somos)
 *
 * Réplica direta da seção da Home, adaptada para Dark Mode com fundo escuro
 * e efeito de luz radial no topo, exigindo textos brancos para alto contraste.
 */
export function AboutESG() {
  return (
    <section
      className="w-full py-20 lg:py-24 overflow-hidden"
      style={{
        background:
          'radial-gradient(57.93% 57.93% at 50% -9.8%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.00) 100%), #184755',
      }}
    >
      <div className="container mx-auto px-6 relative z-10">

        {/* Cabeçalho */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <EyebrowLabel>ESG & ODS</EyebrowLabel>

          <h2 className="mt-4 font-serif font-semibold text-3xl md:text-4xl lg:text-[48px] leading-[1.2] text-white">
            Compromisso com o{' '}
            <br className="hidden sm:block" />
            <span className="text-accent">Desenvolvimento Sustentável</span>
          </h2>

          <p className="mt-6 font-sans text-base text-white/90 leading-relaxed">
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
                className="w-[179px] h-[178px] object-contain hover:scale-105 transition-transform duration-300 brightness-110"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
