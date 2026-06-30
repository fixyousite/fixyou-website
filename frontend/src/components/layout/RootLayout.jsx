import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar.jsx'
import { Footer } from './Footer.jsx'

/**
 * RootLayout — chrome do site institucional: Navbar fixa no topo, conteúdo da
 * rota ativa (via <Outlet />) e Footer ao final. Aplicado à árvore de rotas "/"
 * em App.jsx. A rota /library NÃO usa este layout (sandbox sem navbar/footer).
 *
 * Sem <main> aqui de propósito: cada página (ex.: Home) já traz o seu próprio
 * <main>, então o Outlet renderiza direto para não aninhar landmarks.
 */
export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-canvas">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}
