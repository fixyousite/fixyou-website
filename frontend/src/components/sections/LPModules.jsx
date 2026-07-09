import React from 'react'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { EyebrowLabel } from '../ui/eyebrow-label'

const MODULES_DATA = [
  {
    id: "core",
    title: "FixYou CORE",
    subtitle: "O coração do software.",
    description: "Módulo base de interoperabilidade. Estrutura sua instituição, conecta gestores e profissionais, e integra Qualificação e Gestão de Pessoas aos Algoritmos Inteligentes.",
    note: "A base que toda a operação precisa — e que nenhuma outra plataforma entrega com essa profundidade.",
    features: [
      "Desenho de Unidades, Departamentos, Setores e Posições",
      "Vínculos de Gestores e Profissionais",
      "Gestão de Qualificação e Preferências",
      "Gestão da Presença e de Pendências de Registros",
      "Gestão da Escala Matriz e Publicada",
      "App do Profissional + versão Web do Gestor",
      "Relatórios Essenciais",
      "Home com alertas da Operação – Passado, Presente e Futuro."
    ]
  },
  {
    id: "north",
    title: "FixYou NORTH",
    subtitle: "O norte estratégico para o CEO e o CFO.",
    description: "Módulo da Solução Financeira Inteligente. Gestão de pagamentos e regras financeiras para múltiplos tipos de contrato, com controle total do fluxo de caixa.",
    note: "Único software que unifica gestão financeira de CLT, PJ, Societário e Outros em um só lugar.",
    features: [
      "Pagamentos fixos e variáveis ligados ao Plano Operativo",
      "Regras Financeiras para contratos CLT, PJ, Societário e Outros",
      "Gestão interna da Operação de Antecipação financeira ou delegada a parceiros",
      "Relatórios Financeiros",
      "Inteligência, segurança e compliance"
    ]
  },
  {
    id: "link",
    title: "FixYou LINK",
    subtitle: "A conexão da Valorização Humana à Excelência.",
    description: "A evolução da Gestão de Presença conectada ao Mapa de Situação e à NR-1. Visibilidade e controle da operação em tempo real, com foco no cuidado das pessoas.",
    note: "Seu software não só gerencia — ele protege. Cuida da operação e das pessoas ao mesmo tempo.",
    features: [
      "Mapa de Situação em tempo real",
      "Mapeamento de Saúde Mental e conformidade com a NR-1",
      "Alertas proativos para prevenção de burnout",
      "Algoritmos Inteligentes – ligam as Preferências do Profissional às do Gestor e do Plano Operativo",
      "Experiência CLT full",
      "Relatórios Avançados",
      "Gestão em tempo real para decisões ágeis"
    ]
  }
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
      stiffness: 85,
      damping: 16,
    },
  },
}

/**
 * Componente <LPModules />
 * 
 * Seção de exibição dos módulos (Core, North, Link) para a Landing Page.
 * Layout: Grid responsivo de 2 colunas no desktop (texto à esquerda, checklist à direita).
 * Cores, tipografia e ícones totalmente fiéis ao design do Figma.
 */
export function LPModules() {
  return (
    <section className="w-full py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Cabeçalho da Seção (Alinhado à esquerda) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col items-start text-left w-full mb-16 lg:mb-20"
        >
          {/* Eyebrow Label */}
          <motion.div variants={itemVariants} className="mb-4">
            <EyebrowLabel>MÓDULOS</EyebrowLabel>
          </motion.div>

          {/* Título Principal (H2) */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-ink text-4xl lg:text-6xl tracking-tight mt-4 mb-6 leading-[1.15]"
          >
            Cresça na plataforma <span className="text-accent">no seu próprio ritmo.</span>
          </motion.h2>

          {/* Parágrafo de Descrição */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-ink/80 text-lg leading-relaxed max-w-[850px]"
          >
            O FixYou é estruturado em três módulos complementares e integrados. Cada um resolve 
            uma camada crítica da sua operação — e juntos formam um ecossistema completo de gestão.
          </motion.p>
        </motion.div>

        {/* Lista de Módulos (Cards Grid) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col gap-8 w-full"
        >
          {MODULES_DATA.map((module) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              className="bg-[#184755] rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 w-full shadow-lg border border-white/5 select-none"
            >
              
              {/* Coluna Esquerda: Conteúdo Teórico */}
              <div className="flex flex-col justify-start">
                <h3 className="text-white font-serif text-3xl lg:text-4xl font-bold mb-4">
                  {module.title}
                </h3>
                <h4 className="text-accent font-sans font-bold text-lg mb-6">
                  {module.subtitle}
                </h4>
                <p className="text-white/90 font-sans text-base leading-relaxed mb-8 max-w-none">
                  {module.description}
                </p>
                <p className="text-white/60 font-sans italic text-sm font-light mt-auto">
                  {module.note}
                </p>
              </div>

              {/* Coluna Direita: Checklist de Funcionalidades */}
              <div className="flex flex-col justify-center">
                <ul className="flex flex-col gap-4">
                  {module.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-white/90 font-sans text-sm md:text-base leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
export default LPModules
