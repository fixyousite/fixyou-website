import React from 'react'
import { motion } from 'motion/react'
import { ModuleCard } from '../ui/module-card'
import { EyebrowLabel } from '../ui/eyebrow-label'

// Importações dos mockups/screenshots oficiais
import coreScreenshot from '../../assets/Screenshot 2026-06-17 at 15.37.01 1 1.png'
import northScreenshot from '../../assets/Screenshot 2026-06-17 at 15.37.01 1 3.png'
import linkScreenshot from '../../assets/Screenshot 2026-06-17 at 15.37.01 1 5.png'

// Estrutura de dados dos módulos baseada no Figma
const MODULES_DATA = [
  {
    id: 'core',
    title: 'FixYou CORE',
    subtitle: 'Governança aplicada na Gestão de Pessoas.',
    description: 'Módulo base que estrutura sua Instituição, conecta gestores e profissionais, e integra o Plano Operativo à Qualificação e Gestão da Presença.',
    imageSrc: coreScreenshot,
    href: '/modulos#core'
  },
  {
    id: 'north',
    title: 'FixYou NORTH',
    subtitle: 'Norte Financeiro.',
    description: 'Gestão de pagamentos para diferentes contratos: CLT, PJ, Societários e Outros. Grande Diferencial: O FixYou permite a sua empresa gerir sua própria operação de antecipação de pagamentos ou delegar a terceiros.',
    imageSrc: northScreenshot,
    href: '/modulos#north'
  },
  {
    id: 'link',
    title: 'FixYou LINK',
    subtitle: 'A conexão da Valorização Humana à Excelência.',
    description: 'Visualização da Operação em tempo real. Algoritmos Inteligentes. Conformidade com a NR-1 para ambientes mais seguros, eficientes e saudáveis.',
    imageSrc: linkScreenshot,
    href: '/modulos#link'
  }
]

// Variantes de animação de entrada com Spring Physics
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.05,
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
      stiffness: 85,
      damping: 15,
    },
  },
}

/**
 * Seção de Módulos (Modules)
 * 
 * Renderiza o catálogo de produtos/módulos do FixYou.
 * Fundo claro (bg-white) com grid responsivo de 3 colunas.
 * Utiliza o componente reutilizável <ModuleCard /> da biblioteca.
 * Animação em cascata integrada ao scroll do usuário (whileInView).
 */
export function Modules() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative w-full py-20 md:py-24 bg-white text-[#101010] z-20"
    >
      <div className="container mx-auto px-6">
        
        {/* Cabeçalho alinhado à esquerda */}
        <motion.div variants={itemVariants} className="text-left mb-16 max-w-3xl">
          <EyebrowLabel className="mb-4">Módulos</EyebrowLabel>
          <h2 className="font-serif font-bold text-4xl md:text-5xl text-[#101010] mt-4 leading-tight">
            FixYou CORE · NORTH · LINK
          </h2>
          <p className="font-sans text-lg text-[#101010]/75 mt-4 leading-relaxed">
            Uma infraestrutura técnica desenhada para escalar operações complexas.
          </p>
        </motion.div>
 
        {/* Grid de Módulos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MODULES_DATA.map((module) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              className="flex"
            >
              <ModuleCard
                title={module.title}
                subtitle={module.subtitle}
                description={module.description}
                imageSrc={module.imageSrc}
                href={module.href}
                className="w-full"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  )
}
