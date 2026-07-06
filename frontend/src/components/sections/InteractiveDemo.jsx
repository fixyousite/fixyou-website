import React from 'react'
import { motion } from 'motion/react'
import { Monitor } from 'lucide-react'
import { EyebrowLabel } from '../ui/eyebrow-label'

// Variantes de animação de entrada com Spring Physics
const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 18 },
  },
}

const contentVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 70, damping: 16, delay: 0.15 },
  },
}

/**
 * Seção <InteractiveDemo />
 * 
 * Exibe uma demonstração do software interativa.
 * Desktop (lg+): Renderiza o espaço reservado para o embed do iframe (altura 600px).
 * Mobile (<lg): Renderiza um card informativo elegante instruindo o usuário a 
 * acessar via desktop para uma melhor experiência e usabilidade.
 */
export function InteractiveDemo() {
  return (
    <section id="demo-interativa" className="w-full bg-white py-20 lg:py-24">
      <div className="container mx-auto px-6">

        {/* Cabeçalho */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 lg:mb-16"
        >
          <EyebrowLabel>TESTE AGORA</EyebrowLabel>
          <h2 className="mt-4 font-serif font-semibold text-3xl md:text-4xl lg:text-[48px] leading-[1.2] text-ink">
            Interaja com a Demo
          </h2>
        </motion.div>

        {/* Bloco de Conteúdo / Exibição Condicional */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Container DESKTOP (Embed do Software) */}
          <div className="hidden lg:flex w-full max-w-6xl mx-auto h-[600px] bg-gray-50 border border-gray-200 rounded-2xl items-center justify-center shadow-inner relative overflow-hidden">
            <iframe 
              src="https://capture.navattic.com/cmq71icdd000c04le9a6r2psd" 
              aria-label="Interactive demo" 
              style={{ border: 'none', width: '100%', height: '100%' }} 
              data-navattic-demo-id="cmq71icdd000c04le9a6r2psd" 
              allow="fullscreen"
            ></iframe>
          </div>

          {/* Container MOBILE (Aviso amigável de UX) */}
          <div className="flex lg:hidden flex-col items-center text-center p-8 mx-auto w-full bg-surface-teal/5 border border-surface-teal/10 rounded-2xl">
            <Monitor size={48} className="text-accent mb-4 shrink-0" />
            <h3 className="text-xl font-semibold text-ink mb-2">
              Experiência Otimizada para Desktop
            </h3>
            <p className="text-body font-sans text-sm leading-relaxed">
              Para interagir com a plataforma completa e visualizar todos os recursos da nossa
              Demo, acesse este site através do seu computador.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
