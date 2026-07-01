import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'
import { cn } from '../../utils/cn'

// Importação da logo branca oficial
import logoWhite from '../../assets/logo fixyou branca 1.png'

// Rotas tradicionais especificadas
const navLinks = [
  { to: '/', label: 'Início', end: true },
  { to: '/o-fixyou', label: 'O FixYou' },
  { to: '/modulos', label: 'Módulos' },
  { to: '/quem-somos', label: 'Quem somos' },
  { to: '/blog', label: 'Blog' },
]

/**
 * Componente <Navbar /> (ou Header)
 * 
 * Cabeçalho e menu de navegação global do FixYou.
 * Fica fixo no topo, possui transição de opacidade/cor de fundo e encolhe
 * de 96px (h-24) para 80px (h-20) após rolagem superior de 50px.
 * Menu móvel responsivo com transições Framer Motion integradas.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  // Detecta se a rota atual faz parte do Blog
  const isBlogPage = location.pathname.startsWith('/blog')

  // Monitora o scroll para aplicar as classes de shrink e background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Função para rolar suavemente até o rodapé de contato
  const handleScrollToContact = () => {
    const footerEl = document.getElementById('contato')
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b',
        isScrolled || isMobileMenuOpen || isBlogPage
          ? 'bg-surface-teal shadow-md h-20 border-white/5'
          : 'bg-transparent h-24 border-transparent'
      )}
    >
      <nav className="container mx-auto px-6 flex h-full items-center justify-between">
        {/* Logo à esquerda */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <img
            src={logoWhite}
            alt="FixYou Logo"
            className="h-8 md:h-10 w-auto object-contain"
          />
        </Link>

        {/* Links de Navegação (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'font-sans text-sm font-semibold transition-colors duration-300 relative py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded',
                  isActive
                    ? 'text-accent'
                    : 'text-white/80 hover:text-accent'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-accent rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* CTA Button (Desktop) — variant="secondary" + size md (padrão),
            idêntico ao botão "Veja Demo Interativa" do Hero. Só className de
            visibilidade responsiva; sem override de altura/padding/fonte. */}
        <Button
          variant="secondary"
          className="hidden md:inline-flex"
          onClick={handleScrollToContact}
        >
          Contato
        </Button>

        {/* Hamburger Button (Mobile Toggle) */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-white/90 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary rounded"
          aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Menu Dropdown Móvel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="absolute top-full left-0 w-full bg-surface-teal border-t border-white/5 px-6 py-8 flex flex-col gap-4 md:hidden z-40 shadow-lg"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'font-sans text-base font-semibold py-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded text-left',
                    isActive ? 'text-accent' : 'text-white/80 hover:text-accent'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}

            <Button
              variant="secondary"
              className="w-full mt-4"
              onClick={() => {
                setIsMobileMenuOpen(false)
                handleScrollToContact()
              }}
            >
              Contato
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
