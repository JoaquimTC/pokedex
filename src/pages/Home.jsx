import { Link } from 'react-router-dom'
import DexEsquerda from '../components/DexEsquerda'
import { TOTAL, buscarLista, buscarPokemon } from '../api/pokeapi'
import { useBusca } from '../hooks/useBusca'

// Muda a cada dia, mas é o mesmo para todo mundo no mesmo dia
function idDoDia() {
  const hoje = new Date()
  const dia = Math.floor((hoje - new Date(hoje.getFullYear(), 0, 0)) / 86400000)
  return (dia % TOTAL) + 1
}

export default function Home() {
  const destaqueId = idDoDia()
  const { dados: lista } = useBusca(buscarLista, 'lista')
  const { dados: destaque, carregando } = useBusca(() => buscarPokemon(destaqueId), destaqueId)

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] md:py-16">
      <div className="flex flex-col gap-5">
        <h1 className="font-display text-6xl leading-none sm:text-7xl lg:text-8xl">Pokédex</h1>
        <p className="max-w-md text-lg text-white/85">
          Pesquise qualquer um dos {TOTAL} Pokémon da primeira geração pelo nome ou pelo número.
          Ele aparece na tela, solta o grito e mostra tipos, atributos e evolução.
        </p>
        <ul className="flex flex-col gap-2 text-white/85">
          <li>Aperte o botão preto para ouvir o grito.</li>
          <li>Use o direcional para ir ao Pokémon anterior ou ao próximo.</li>
          <li>Troque entre o grito atual e o do Game Boy.</li>
        </ul>
        <div className="flex flex-wrap gap-3">
          <Link
            to={`/pokemon/${destaqueId}`}
            className="rounded-full bg-white px-6 py-3 font-bold text-dex shadow-[0_4px_0_rgb(0_0_0/0.25)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Abrir o Pokémon do dia
          </Link>
          <Link
            to="/pokemon"
            className="rounded-full px-6 py-3 font-bold text-white ring-2 ring-white/40 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Ver a lista dos {TOTAL}
          </Link>
        </div>
      </div>

      <DexEsquerda id={destaqueId} poke={destaque} carregando={carregando} lista={lista} />
    </div>
  )
}
