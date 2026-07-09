import React from 'react'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'

// Dados dos três pilares do módulo LP
const LP_PILLARS = [
  {
    title: 'Plano Operativo',
    description: 'A Eficiência que Otimiza Operações.',
  },
  {
    title: 'Solução Financeira inteligente',
    description: 'Flexibilidade e Controle ao seu Alcance.',
  },
  {
    title: 'Valorização Humana',
    description: 'Respeitando as normas, valorizando a vida.',
  },
]

// Variantes de animação de entrada com Spring Physics
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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
 * Componente <LPWhatIsFixYou />
 * 
 * Segunda seção da Landing Page.
 * Apresenta a essência da plataforma e detalha os 3 pilares estruturais.
 * Grid responsivo: 1 coluna no mobile e 3 colunas no desktop.
 */
export function LPWhatIsFixYou() {
  return (
    <section className="w-full py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Cabeçalho da Seção (Centralizado) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16 lg:mb-24"
        >
          {/* Eyebrow Label */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>O QUE É O FIXYOU</EyebrowLabel>
          </motion.div>

          {/* Título Principal (H2) */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-ink text-4xl lg:text-6xl tracking-tight mt-4 mb-6 leading-[1.15]"
          >
            Três pilares. Uma plataforma. <span className="text-accent">Operação completa.</span>
          </motion.h2>

          {/* Parágrafo de Descrição */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-ink/80 text-lg leading-relaxed max-w-3xl"
          >
            O FixYou foi criado para ir além do software de RH tradicional. A plataforma integra 
            dados da operação, do financeiro e das pessoas em tempo real, para que gestores tomem 
            decisões com clareza, segurança e governança.
          </motion.p>
        </motion.div>

        {/* Grid de 3 Pilares */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 w-full"
        >
          {LP_PILLARS.map((pilar, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="border-l-4 border-[#184755] pl-6 py-4 flex flex-col justify-center select-none group transition-all duration-300 hover:border-accent"
            >
              <h3 className="font-serif text-xl font-bold text-accent mb-2 transition-colors duration-300 group-hover:text-primary">
                {pilar.title}
              </h3>
              <p className="font-sans text-ink/90 text-base leading-relaxed">
                {pilar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
export default LPWhatIsFixYou
