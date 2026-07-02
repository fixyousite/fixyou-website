import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Componente <ScrollToTop />
 * 
 * Escuta as mudanças de rota (pathname) e redefine a rolagem do navegador
 * para o topo absoluto (0, 0) imediatamente, prevenindo que novas páginas
 * herdem a posição de rolagem do rodapé de páginas anteriores.
 * 
 * Ele ignora a redefinição se houver uma âncora hash na URL (ex: #core),
 * permitindo que o scroll do elemento âncora ocorra normalmente.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      const timer = setTimeout(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant'
        })
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}
