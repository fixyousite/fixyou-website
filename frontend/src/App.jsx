import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import { ComponentLibrary } from './pages/ComponentLibrary.jsx'

/**
 * App — roteamento raiz.
 * - `/`               → HomePage (institucional)
 * - `/design-system`  → ComponentLibrary (sandbox interno da Fase 2)
 * Novas rotas entram aqui à medida que as páginas forem construídas.
 */
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/design-system" element={<ComponentLibrary />} />
    </Routes>
  )
}

export default App
