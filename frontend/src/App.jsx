import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'

/**
 * App — roteamento raiz. Fase 1: apenas a HomePage de smoke.
 * Novas rotas entram aqui à medida que as páginas forem construídas.
 */
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  )
}

export default App
