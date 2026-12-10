import { Link } from 'react-router-dom'
import ImagemPokemon from '../components/ImagemPokemon'
import SeloTipo from '../components/SeloTipo'
import { TOTAL, buscarLista, numero } from '../api/pokeapi'
import { TIPOS } from '../data/tipos'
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
  const destaque = lista?.find((p) => p.id === destaqueId)
  const corDestaque = destaque ? TIPOS[destaque.tipos[0]].cor : '#ffffff'

  return (
    <>
      <section className="overflow-hidden bg-tinta text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-10 pb-14 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-16 md:pb-20">
          <div className="flex flex-col gap-5">
            <h1 className="font-display text-6xl leading-none sm:text-7xl lg:text-8xl">Pokédex</h1>
            <p className="max-w-md text-lg text-white/80">
              Os {TOTAL} Pokémon da primeira geração, de Bulbasaur a Mew. Veja tipos, atributos,
              habilidades e a linha de evolução de cada um.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/pokemon"
                className="rounded-full bg-white px-6 py-3 font-bold text-tinta transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Ver os {TOTAL} Pokémon
              </Link>
              <Link
                to={`/pokemon/${destaqueId}`}
                className="rounded-full px-6 py-3 font-bold text-white ring-2 ring-white/30 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Abrir o Pokémon do dia
              </Link>
            </div>
          </div>

          <Link
            to={`/pokemon/${destaqueId}`}
            className="relative mx-auto flex w-full max-w-sm flex-col items-center rounded-3xl focus-visible:outline-2 focus-visible:outline-white"
            aria-label={`Pokémon do dia: ${destaque?.nome ?? numero(destaqueId)}`}
          >
            <div className="relative grid aspect-square w-full place-items-center">
              <div className="absolute inset-0 rounded-full border-2 border-white/10" />
              <div className="absolute inset-[12%] rounded-full border-2 border-white/15" />
              <div
                className="absolute inset-[24%] rounded-full opacity-50 blur-2xl transition-colors duration-700"
                style={{ background: corDestaque }}
              />
              <div className="anima-pulo relative w-[78%]">
                <div className="anima-flutua">
                  <ImagemPokemon id={destaqueId} nome={destaque?.nome ?? ''} prioridade className="w-full drop-shadow-2xl" />
                </div>
              </div>
            </div>
            <div className="-mt-4 flex items-center gap-3 rounded-full bg-white px-5 py-2 text-tinta shadow-lg">
              <span className="text-sm text-tinta/60">Pokémon do dia</span>
              <span className="font-display text-lg">{destaque?.nome ?? '...'}</span>
              <span className="text-sm text-tinta/60">{numero(destaqueId)}</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-4xl">Tipos</h2>
        <p className="mt-2 max-w-xl text-tinta/70">
          Todo Pokémon tem um ou dois tipos. Escolha um para ver só os Pokémon dele.
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-3 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Object.entries(TIPOS).map(([chave, tipo]) => {
            const doTipo = lista?.filter((p) => p.tipos.includes(chave)) ?? []
            if (lista && doTipo.length === 0) return null // ex: Sombrio não existe na 1ª geração
            const exemplo = doTipo.find((p) => p.tipos[0] === chave) ?? doTipo[0]

            return (
              <li key={chave}>
                <Link
                  to={`/pokemon?tipo=${chave}`}
                  className="flex h-full items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-tinta/10 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta"
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl" style={{ background: `${tipo.cor}33` }}>
                    {exemplo && <ImagemPokemon id={exemplo.id} nome={exemplo.nome} className="w-12" />}
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <SeloTipo tipo={chave} pequeno />
                    <span className="text-xs text-tinta/60">
                      {lista ? `${doTipo.length} Pokémon` : 'Carregando...'}
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
