import React from 'react'
import { motion } from 'motion/react'

// Importando a imagem oficial do Figma (Pilares em Círculo)
import pilaresCirculoImage from '../../assets/pilares-circulo-about.png'

// Variantes de animação de entrada com Spring Physics
const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 18,
      duration: 0.6
    }
  }
}

/**
 * Componente <LPThreePillars />
 * 
 * Seção intermediária da Landing Page que exibe graficamente os três pilares do FixYou.
 * Renderiza a arte dos pilares em círculo com um efeito de revelação suave (ScrollReveal).
 */
export function LPThreePillars() {
  return (
    <section className="w-full py-16 lg:py-24 bg-[#184755]">
      <div className="container mx-auto px-6 flex justify-center items-center">
        
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full flex justify-center items-center"
        >
          <img
            src={pilaresCirculoImage}
            alt="Três Pilares do FixYou: Operativo, Financeiro e Humano"
            className="w-full max-w-[450px] h-auto object-contain select-none pointer-events-none"
          />
        </motion.div>

      </div>
    </section>
  )
}
export default LPThreePillars
