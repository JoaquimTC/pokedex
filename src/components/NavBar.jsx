import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { TOTAL } from '../api/pokeapi'

// NavLink recebe isActive e permite mudar a classe do link da rota atual
function classeLink({ isActive }) {
  const base =
    'rounded-full px-4 py-2 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
  return isActive
    ? `${base} bg-white text-dex`
    : `${base} text-white/75 hover:bg-white/10 hover:text-white`
}

const LINKS = [
  { para: '/', texto: 'Início', end: true },
  { para: '/pokemon', texto: 'Pokémon' },
]

export default function NavBar() {
  const [aberto, setAberto] = useState(false)
  const navigate = useNavigate()
  function irParaAleatoria() {
    setAberto(false)
    const sorteado = Math.floor(Math.random() * TOTAL) + 1
    navigate(`/pokemon/${sorteado}`)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-4 border-dex-escuro bg-dex shadow-lg shadow-black/30">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Principal">
        <Link to="/" className="flex items-center gap-2 rounded-lg font-display text-2xl text-white focus-visible:outline-2 focus-visible:outline-white">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white" aria-hidden="true">
            <span className="relative h-7 w-7 rounded-full bg-gradient-to-br from-[#8fd3ff] via-lente to-[#0f5fc4] ring-2 ring-[#0b3f8a]">
              <span className="absolute top-1 left-1.5 h-2 w-2 rounded-full bg-white/80" />
            </span>
          </span>
          Pokédex
        </Link>

        {/* desktop */}
        <div className="hidden items-center gap-1 sm:flex">
          {LINKS.map((l) => (
            <NavLink key={l.para} to={l.para} end={l.end} className={classeLink}>
              {l.texto}
            </NavLink>
          ))}
          <button
            onClick={irParaAleatoria}
            className="ml-2 rounded-full bg-[#ffd23f] px-4 py-2 font-bold text-tinta transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Sortear Pokémon
          </button>
        </div>

        {/* celular */}
        <button
          onClick={() => setAberto((a) => !a)}
          aria-expanded={aberto}
          aria-controls="menu-celular"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          className="grid h-11 w-11 place-items-center rounded-lg text-white hover:bg-white/10 sm:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {aberto && (
        <div id="menu-celular" className="flex flex-col gap-1 border-t border-white/20 px-4 pt-2 pb-4 sm:hidden">
          {LINKS.map((l) => (
            <NavLink key={l.para} to={l.para} end={l.end} className={classeLink} onClick={() => setAberto(false)}>
              {l.texto}
            </NavLink>
          ))}
          <button
            onClick={irParaAleatoria}
            className="mt-1 rounded-full bg-[#ffd23f] px-4 py-2 text-left font-bold text-tinta"
          >
            Sortear Pokémon
          </button>
        </div>
      )}
    </header>
  )
}
