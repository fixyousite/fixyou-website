import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollToTop } from './components/layout/ScrollToTop.jsx'
import { RootLayout } from './components/layout/RootLayout.jsx'
import { Home } from './pages/Home.jsx'
import { AboutFixYou } from './pages/AboutFixYou.jsx'
import { AboutUs } from './pages/AboutUs.jsx'
import { Modules } from './pages/Modules.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import { PoliticaPrivacidade } from './pages/PoliticaPrivacidade.jsx'
import { TermosUso } from './pages/TermosUso.jsx'
import { ComponentLibrary } from './pages/ComponentLibrary.jsx'
import { LandingPage } from './pages/LandingPage.jsx'
import { CookieBanner } from './components/ui/cookie-banner.jsx'

/**
 * App — roteamento raiz (Fase 3).
 * - `/library`      → ComponentLibrary direto (sandbox interno, sem navbar/footer).
 * - `/landing-page` → LandingPage direto (sem navbar, com footer de conversão).
 * - `/`             → RootLayout (Navbar + Footer); rota `index` renderiza a Home.
 *
 * O BrowserRouter vive aqui (não no main.jsx) para centralizar o roteamento.
 */
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Sandbox interno — sem o chrome do site */}
        <Route path="/library" element={<ComponentLibrary />} />
        <Route path="/landing-page" element={<LandingPage />} />

        {/* Site institucional — com layout (Navbar + Footer) */}
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="o-fixyou" element={<AboutFixYou />} />
          <Route path="quem-somos" element={<AboutUs />} />
          <Route path="modulos" element={<Modules />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="politica-de-privacidade" element={<PoliticaPrivacidade />} />
          <Route path="termos-de-uso" element={<TermosUso />} />
        </Route>
      </Routes>
      <CookieBanner />
    </BrowserRouter>
  )
}

export default App
