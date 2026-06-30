import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout.jsx'
import { Home } from './pages/Home.jsx'
import { ComponentLibrary } from './pages/ComponentLibrary.jsx'

/**
 * App — roteamento raiz (Fase 3).
 * - `/library` → ComponentLibrary direto (sandbox interno, sem navbar/footer).
 * - `/`        → RootLayout (Navbar + Footer); rota `index` renderiza a Home.
 *
 * O BrowserRouter vive aqui (não no main.jsx) para centralizar o roteamento.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Sandbox interno — sem o chrome do site */}
        <Route path="/library" element={<ComponentLibrary />} />

        {/* Site institucional — com layout (Navbar + Footer) */}
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
