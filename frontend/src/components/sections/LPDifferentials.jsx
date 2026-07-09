import React from 'react'
import { motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { EyebrowLabel } from '../ui/eyebrow-label'

// Import da imagem de diferencial
import porqueFixyouImage from '../../assets/porque-fixyou.png'

const DIFFERENTIALS_LIST = [
  "Única plataforma com gestão de contratos CLT, PJ, Societário e Outros contratos — em um único lugar, com compliance integrado.",
  "Gestão de Pessoas baseada em Plano Operativo — Desenho das posições e suas regras em Unidades, Departamento e Setores.",
  "Mapa de Situação — visibilidade da operação em tempo real. Alertas do quantitativo ideal e mínimo, indicando setores e posições descobertas. Previne surpresas. Facilita a tomada de decisão. A operação visível em sua mão.",
  "Governança e transparência — da escala ao pagamento, com segurança e rastreabilidade.",
  "NR-1 com objetividade — mapeamento de Saúde Mental e prevenção de burnout conectadas às ferramentas únicas de Gestão de Pessoas que o FixYou fornece.",
  "Antecipação financeira sob controle da empresa — A operação está estruturada no software. Gerir internamente ou delegar a parceiros: a escolha é sua.",
  "Algoritmos Inteligentes — cruzam preferências do profissional com necessidades da operação e sugerem as alocações mais assertivas.",
  "Gestão justa, transparente e ética — em conformidade com a LGPD e os princípios do ESG. A segurança e a sustentabilidade a serviço da Governança."
]

// Variantes de animação de entrada com Spring Physics
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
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

const imageVariants = {
  hidden: { opacity: 0, scale: 0.98, x: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 18,
      duration: 0.6
    }
  }
}

/**
 * Componente <LPDifferentials />
 * 
 * Seção de Diferenciais para a Landing Page.
 * Apresenta layout 50/50 com imagem na esquerda e lista de diferenciais na direita.
 * Total fidelidade visual ao grid, tipografias e ícones do Figma.
 */
export function LPDifferentials() {
  return (
    <section className="w-full py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Coluna Esquerda: Imagem com cantos arredondados */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative w-full h-[500px] lg:h-[700px] rounded-3xl overflow-hidden shadow-xl"
        >
          <img
            src={porqueFixyouImage}
            alt="Diferenciais FixYou"
            className="w-full h-full object-cover select-none pointer-events-none"
          />
        </motion.div>

        {/* Coluna Direita: Cabeçalho e Lista de Diferenciais */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col justify-start"
        >
          {/* Eyebrow Label */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>POR QUE O FIXYOU É DIFERENTE</EyebrowLabel>
          </motion.div>

          {/* Título Principal (H2) */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-4xl lg:text-5xl xl:text-6xl text-ink leading-[1.1] mt-4 mb-10"
          >
            Diferenciais que definem<br/>o Padrão FixYou
          </motion.h2>

          {/* Lista de Diferenciais */}
          <ul className="flex flex-col gap-5">
            {DIFFERENTIALS_LIST.map((differential, index) => (
              <motion.li
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4"
              >
                <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                <span className="font-sans text-ink/80 text-sm md:text-base leading-relaxed">
                  {differential}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  )
}
export default LPDifferentials
