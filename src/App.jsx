import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import Detalhes from './pages/Detalhes'
import NaoEncontrado from './pages/NaoEncontrado'

// PARTE 1 — Routes escolhe qual Route combina com a URL atual.
// PARTE 2 — as rotas ficam ANINHADAS dentro do Layout, que mostra
// NavBar e rodapé em todas as páginas e coloca a página no <Outlet />.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pokemon" element={<Listagem />} />
        {/* PARTE 3 — rota dinâmica: :id é um parâmetro da URL */}
        <Route path="pokemon/:id" element={<Detalhes />} />
        <Route path="*" element={<NaoEncontrado />} />
      </Route>
    </Routes>
  )
}
