import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import NavBar from './NavBar'
import Rodape from './Rodape'

// Layout padrão: NavBar e rodapé escritos UMA vez.
// O <Outlet /> é o "buraco" onde entra a página da rota atual.
export default function Layout() {
  const { pathname } = useLocation()

  // Ao trocar de página, volta para o topo (como um site normal faria)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-papel font-sans text-tinta">
      <NavBar />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Rodape />
    </div>
  )
}
