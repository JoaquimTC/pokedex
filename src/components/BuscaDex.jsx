import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { procurar } from '../api/pokeapi'

// Campo de busca da Pokédex: aceita nome ou número.
// Ao achar, navega para /pokemon/:id (que lê o id com useParams).
export default function BuscaDex({ lista, onNaoAchou }) {
  const [texto, setTexto] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!lista) return
    const achado = procurar(lista, texto)
    if (achado) {
      setTexto('')
      navigate(`/pokemon/${achado.id}`, { state: { tocar: true } })
    } else {
      onNaoAchou?.(texto.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-1.5" role="search">
      <label htmlFor="busca-dex" className="text-sm font-bold text-white">
        Pesquisar Pokémon
      </label>
      <div className="flex gap-2">
        <input
          id="busca-dex"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          list="nomes-pokemon"
          placeholder="Nome ou número"
          autoComplete="off"
          className="h-12 min-w-0 flex-1 rounded-lg border-4 border-black/60 bg-tela px-3 font-tela text-2xl text-led placeholder:text-led/40 outline-none focus:border-lente"
        />
        <button
          type="submit"
          disabled={!lista}
          className="h-12 shrink-0 rounded-lg bg-lente px-4 font-bold text-white shadow-[0_4px_0_#0b3f8a] transition-transform active:translate-y-1 active:shadow-none disabled:opacity-60 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Buscar
        </button>
      </div>
      <datalist id="nomes-pokemon">
        {lista?.map((p) => (
          <option key={p.id} value={p.nome} />
        ))}
      </datalist>
    </form>
  )
}
