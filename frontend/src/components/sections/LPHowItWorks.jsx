import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, ArrowRight } from 'lucide-react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { Button } from '../ui/button'

const HOW_IT_WORKS_DATA = [
  {
    id: 1,
    title: "Estruture sua operação",
    buttonText: "Ver mais",
    modalContent: [
      "Desenhe sua Instituição: unidades, departamentos, setores e posições;",
      "Defina quantas pessoas cada setor precisa (ideal e mínimo);",
      "Quais horários, com quais regras e com quais qualificações.",
      "O FixYou transforma esse mapa em inteligência operacional."
    ]
  },
  {
    id: 2,
    title: "Aloque as pessoas certas",
    buttonText: "Ver mais",
    modalContent: [
      "Os Algoritmos Inteligentes cruzam o Plano Operativo com as preferências e qualificações de cada profissional, sugerindo alocações assertivas;",
      "O Mapa de Situação mostra, em tempo real, o que está acontecendo em cada setor (presenças, ausências, riscos e gargalos)."
    ]
  },
  {
    id: 3,
    title: "Controle o financeiro e valorize o time",
    buttonText: "Ver mais",
    modalContent: [
      "Gerencie pagamentos para contratos (CLT, PJ, Societário e Outros) em uma única plataforma;",
      "Monitore saúde mental, previna o burnout;",
      "Crie ambientes de trabalho mais justos, eficientes e saudáveis."
    ]
  }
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
 * Componente <LPHowItWorks />
 * 
 * Seção "Como Funciona" da Landing Page.
 * Apresenta 3 cards com alturas uniformes em grid responsivo.
 * Oferece modal interativo (pop-up) com AnimatePresence para exibir mais detalhes.
 */
export function LPHowItWorks() {
  const [activeModal, setActiveModal] = useState(null)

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
            <EyebrowLabel>COMO FUNCIONA</EyebrowLabel>
          </motion.div>

          {/* Título Principal (H2) */}
          <motion.h2
            variants={itemVariants}
            className="font-serif font-bold text-ink text-4xl lg:text-6xl tracking-tight mt-4 mb-6 leading-[1.15] lg:whitespace-nowrap"
          >
            Simples de entender. <span className="text-accent">Poderoso na prática.</span>
          </motion.h2>

          {/* Parágrafo de Descrição */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-ink/80 text-lg leading-relaxed max-w-3xl"
          >
            O FixYou guia o gestor em um fluxo claro e intuitivo — do planejamento da operação 
            até o cuidado com as pessoas. Em três movimentos, sua organização ganha estrutura, 
            controle e visibilidade.
          </motion.p>
        </motion.div>

        {/* Grid de Cards Uniformes */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-stretch"
        >
          {HOW_IT_WORKS_DATA.map((card) => (
            <motion.div
              key={card.id}
              variants={itemVariants}
              className="flex flex-col h-full bg-[#184755] p-8 md:p-10 rounded-2xl shadow-lg border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl select-none"
            >
              {/* Indicador do Passo */}
              <span className="font-sans font-black text-white/10 text-5xl md:text-6xl block mb-6">
                0{card.id}
              </span>
              
              {/* Título do Card */}
              <h3 className="font-serif font-bold text-white text-xl md:text-2xl mb-8 leading-[1.25]">
                {card.title}
              </h3>
              
              {/* Botão de Visualização Discreta (Ver Mais) */}
              <button
                onClick={() => setActiveModal(card)}
                className="mt-auto text-accent hover:text-white font-sans font-bold text-sm inline-flex items-center gap-1.5 transition-colors duration-200 cursor-pointer self-start group"
              >
                {card.buttonText} <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Modal Interativo com AnimatePresence */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop/Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ type: 'spring', stiffness: 100, damping: 18 }}
              className="relative bg-white w-[500px] max-w-[90vw] shrink-0 rounded-2xl p-8 md:p-10 shadow-2xl z-10 flex flex-col gap-6 text-left"
            >
              {/* Fechar no "X" */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-ink transition-colors p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer"
                aria-label="Fechar modal"
              >
                <X size={20} />
              </button>

              <div>
                <span className="font-sans font-bold text-xs text-accent uppercase tracking-wider block mb-1">
                  Etapa 0{activeModal.id}
                </span>
                <h3 className="font-serif font-bold text-2xl md:text-3xl text-ink leading-tight">
                  {activeModal.title}
                </h3>
              </div>

              {/* Lista estilizada do conteúdo do modal */}
              <ul className="flex flex-col gap-3.5 my-2">
                {activeModal.modalContent.map((text, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                    <p className="font-sans text-body text-base leading-relaxed">
                      {text}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Botão de Fechar */}
              <div className="mt-2 flex justify-end">
                <Button 
                  variant="primary" 
                  className="h-10 text-sm px-6"
                  onClick={() => setActiveModal(null)}
                >
                  Entendi
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  )
}
export default LPHowItWorks
