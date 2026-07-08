import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { Button } from './button'

const CONSENT_KEY = 'sf_cookie_consent'

/**
 * <CookieBanner /> — Banner de consentimento de cookies (LGPD).
 * Fixo na base da tela, desliza de baixo para cima. Persiste a escolha em
 * localStorage (chave `sf_cookie_consent`) e não reaparece após o consentimento.
 */
export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(CONSENT_KEY)) {
      setIsVisible(true)
    }
  }, [])

  const persistConsent = (value) => {
    localStorage.setItem(CONSENT_KEY, value)
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="cookie-banner"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="fixed bottom-0 left-0 z-50 w-full border-t border-white/10 bg-surface-teal shadow-[0_-8px_30px_rgba(0,0,0,0.25)]"
          role="dialog"
          aria-live="polite"
          aria-label="Aviso de cookies"
        >
          <div className="container mx-auto flex flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl font-sans text-sm leading-relaxed text-white/85">
              Utilizamos cookies para melhorar a sua experiência de navegação, analisar o tráfego do
              site e personalizar conteúdo. Ao continuar, você concorda com a nossa{' '}
              <Link
                to="/politica-de-privacidade"
                className="font-semibold text-accent underline hover:no-underline"
              >
                Política de Privacidade e Cookies
              </Link>
              .
            </p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button variant="secondary" onClick={() => persistConsent('essential')}>
                Configurar
              </Button>
              <Button variant="primary" onClick={() => persistConsent('true')}>
                Aceitar Todos
              </Button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
