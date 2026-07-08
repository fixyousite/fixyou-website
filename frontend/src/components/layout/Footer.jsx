import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { ContactForm } from '../ui/contact-form'

// Importação do asset do ícone da logo menor
import iconLogo from '../../assets/icon-logo.png'

// Variantes de animação Framer Motion com Spring Physics
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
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
 * Componente <Footer />
 * 
 * Rodapé global institucional do FixYou.
 * Contém a seção superior de formulário de contato ("Fale com um Especialista")
 * e a seção inferior (Mini-Rodapé) com logo menor, links legais e copyright.
 * Integra animações scroll-triggered (whileInView) baseadas em Framer Motion.
 */
export function Footer() {
  return (
    <footer
      id="contato"
      style={{
        background: 'radial-gradient(57.93% 57.93% at 50% -9.8%, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.00) 100%), var(--color-surface-teal, #184755)'
      }}
      className="w-full text-white relative overflow-hidden"
    >
      
      {/* Área Superior (Formulário de Contato) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative z-20 container mx-auto px-6 py-20 md:py-24 max-w-4xl text-center flex flex-col items-center"
      >
        {/* Eyebrow Label */}
        <motion.div variants={itemVariants} className="mb-4">
          <EyebrowLabel>Fale com nossa equipe</EyebrowLabel>
        </motion.div>

        {/* Título Principal */}
        <motion.h2
          variants={itemVariants}
          className="font-serif font-bold text-white text-3xl sm:text-4xl md:text-5xl leading-tight mb-12"
        >
          Fale com um Especialista:
        </motion.h2>

        {/* Formulário de Contato */}
        <motion.div variants={itemVariants} className="w-full text-left">
          <ContactForm />
        </motion.div>
      </motion.div>

      {/* Área Inferior (Mini-Rodapé Base) */}
      <div className="border-t border-white/10 w-full py-8 bg-surface-teal relative z-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Esquerda: Logo Ícone menor */}
          <div className="flex items-center shrink-0">
            <img
              src={iconLogo}
              alt="FixYou Ícone"
              className="h-7 w-auto object-contain select-none pointer-events-none"
            />
          </div>

          {/* Centro: Links Legais */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70 font-sans">
            <Link
              to="/politica-de-privacidade"
              className="hover:text-accent transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded px-1"
            >
              Política de Privacidade e Cookies
            </Link>
            <Link
              to="/termos-de-uso"
              className="hover:text-accent transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded px-1"
            >
              Termos e Condições
            </Link>
          </div>

          {/* Direita: Copyright */}
          <div className="text-sm text-white/50 font-sans">
            © {new Date().getFullYear()} FixYou
          </div>
        </div>
      </div>
      
    </footer>
  )
}
