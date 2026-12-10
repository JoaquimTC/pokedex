import { Link, useLocation, useParams } from 'react-router-dom'
import ErroCarregar from '../components/ErroCarregar'
import ImagemPokemon from '../components/ImagemPokemon'
import { TOTAL, buscarLista, buscarPokemon, numero } from '../api/pokeapi'
import { TIPOS } from '../data/tipos'
import { useBusca } from '../hooks/useBusca'

const NOMES_STATS = {
  hp: 'Vida',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Ataque esp.',
  'special-defense': 'Defesa esp.',
  speed: 'Velocidade',
}
const MAX_STAT = 255

export default function Detalhes() {
  // PARTE 3 — useParams lê o :id da rota /pokemon/:id
  const { id } = useParams()
  const { pathname } = useLocation()

  const n = Number(id)
  const valido = /^\d+$/.test(id) && n >= 1 && n <= TOTAL
  const { carregando, dados: poke, erro, tentarDeNovo } = useBusca(
    () => (valido ? buscarPokemon(n) : Promise.resolve(null)),
    id,
  )
  const { dados: lista } = useBusca(buscarLista, 'lista') // só para os nomes dos vizinhos
  const nomeDe = (i) => lista?.find((p) => p.id === i)?.nome

  if (!valido) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-20 text-center">
        <p className="font-display text-6xl break-all text-tinta/20">{id}</p>
        <h1 className="font-display text-3xl">Não existe Pokémon com o número {id}</h1>
        <p className="text-tinta/70">Esta Pokédex vai do 1 (Bulbasaur) ao {TOTAL} (Mew).</p>
        <Link to="/pokemon" className="rounded-full bg-tinta px-6 py-3 font-bold text-white">
          Ver todos os Pokémon
        </Link>
        <LeituraUrl pathname={pathname} id={id} />
      </div>
    )
  }

  if (erro) {
    return (
      <div className="px-4 py-16">
        <ErroCarregar mensagem={erro} onTentar={tentarDeNovo} />
      </div>
    )
  }

  const tipo = poke ? TIPOS[poke.tipos[0]] : null
  const fundo = tipo?.cor ?? '#2C3C7A'
  const textoEscuro = tipo?.claro

  return (
    <>
      <section
        style={{ background: fundo }}
        className={`transition-colors duration-500 ${textoEscuro ? 'text-tinta' : 'text-white'}`}
      >
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pt-6 pb-10 sm:px-6 md:grid-cols-2 md:pb-14">
          <div className="md:order-2">
            <Link
              to="/pokemon"
              className="inline-block rounded-full bg-black/15 px-4 py-2 text-sm font-bold hover:bg-black/25 focus-visible:outline-2 focus-visible:outline-white"
            >
              Voltar para a lista
            </Link>
            <p className="mt-6 font-display text-2xl opacity-70">{numero(n)}</p>
            {poke ? (
              <>
                <h1 className="font-display text-6xl leading-none break-words sm:text-7xl">{poke.nome}</h1>
                {poke.categoria && <p className="mt-1 text-lg opacity-80">{poke.categoria}</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                  {poke.tipos.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white px-3 py-1 text-sm font-bold"
                      style={{ color: TIPOS[t].claro ? '#1E2A5A' : TIPOS[t].cor }}
                    >
                      {TIPOS[t].nome}
                    </span>
                  ))}
                </div>
                {poke.descricao && (
                  <p lang="es" className="mt-5 max-w-md text-lg opacity-90">{poke.descricao}</p>
                )}
              </>
            ) : (
              <div className="mt-2 flex animate-pulse flex-col gap-3 motion-reduce:animate-none" aria-label="Carregando">
                <div className="h-14 w-2/3 rounded-xl bg-white/20" />
                <div className="h-6 w-1/3 rounded-full bg-white/20" />
                <div className="h-20 w-full max-w-md rounded-xl bg-white/15" />
              </div>
            )}
          </div>

          <div className="relative mx-auto grid aspect-square w-full max-w-xs place-items-center md:order-1 md:max-w-sm">
            <div className="absolute inset-[6%] rounded-full bg-white/15" />
            <div className="absolute inset-[20%] rounded-full bg-white/15" />
            <div key={n} className="anima-pulo relative w-[88%]">
              <div className="anima-flutua">
                <ImagemPokemon id={n} nome={poke?.nome ?? ''} prioridade className="w-full drop-shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {carregando || !poke ? (
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-white ring-1 ring-tinta/10 motion-reduce:animate-none" />
          ))}
        </div>
      ) : (
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-3">
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-tinta/10">
            <h2 className="font-display text-2xl">Ficha</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-tinta/60">Altura</dt>
                <dd className="font-display text-2xl">{poke.altura.toLocaleString('pt-BR')} m</dd>
              </div>
              <div>
                <dt className="text-sm text-tinta/60">Peso</dt>
                <dd className="font-display text-2xl">{poke.peso.toLocaleString('pt-BR')} kg</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-sm text-tinta/60">Habilidades</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {poke.habilidades.map((h) => (
                    <span key={h} className="rounded-full bg-papel px-3 py-1 text-sm font-bold capitalize">{h}</span>
                  ))}
                </dd>
              </div>
            </dl>
            <LeituraUrl pathname={pathname} id={id} />
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-tinta/10">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-2xl">Atributos</h2>
              <span className="text-sm text-tinta/60">
                Total <strong className="text-tinta">{poke.stats.reduce((s, x) => s + x.valor, 0)}</strong>
              </span>
            </div>
            <ul className="mt-4 flex flex-col gap-3">
              {poke.stats.map((s) => (
                <li key={s.nome}>
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">{NOMES_STATS[s.nome] ?? s.nome}</span>
                    <span className="tabular-nums text-tinta/70">{s.valor}</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-papel">
                    <div className="h-full rounded-full" style={{ width: `${(s.valor / MAX_STAT) * 100}%`, background: tipo.cor }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-tinta/10">
            <h2 className="font-display text-2xl">Evolução</h2>
            {poke.evolucao.length > 1 ? (
              <ol className="mt-4 flex items-center justify-center gap-1">
                {poke.evolucao.map((estagio, i) => (
                  <li key={i} className="flex items-center gap-1">
                    {i > 0 && (
                      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-tinta/30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-label="evolui para">
                        <path d="M5 12h12M13 6l6 6-6 6" />
                      </svg>
                    )}
                    {/* vários Pokémon no mesmo estágio = evoluções alternativas (ex: Eevee) */}
                    <ul className={`grid gap-1 ${estagio.length > 1 ? 'grid-cols-1 min-[420px]:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3' : ''}`}>
                      {estagio.map((e) => (
                        <li key={e.id}>
                          <Link
                            to={`/pokemon/${e.id}`}
                            aria-current={e.id === poke.id ? 'page' : undefined}
                            className={`flex w-20 flex-col items-center rounded-2xl p-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-tinta ${
                              e.id === poke.id ? 'bg-papel ring-2 ring-tinta/20' : 'hover:bg-papel'
                            }`}
                          >
                            <ImagemPokemon id={e.id} nome={e.nome} className="w-14" />
                            <span className="font-display text-sm leading-tight">{e.nome}</span>
                            <span className="text-xs text-tinta/60">{numero(e.id)}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-tinta/60">{poke.nome} não evolui.</p>
            )}
          </section>
        </div>
      )}

      <nav className="mx-auto flex max-w-6xl justify-between gap-4 px-4 pb-12 sm:px-6" aria-label="Pokémon vizinhos">
        {n > 1 ? <Vizinho id={n - 1} nome={nomeDe(n - 1)} rotulo="Anterior" /> : <span />}
        {n < TOTAL ? <Vizinho id={n + 1} nome={nomeDe(n + 1)} rotulo="Próximo" direita /> : <span />}
      </nav>
    </>
  )
}

function Vizinho({ id, nome, rotulo, direita = false }) {
  return (
    <Link
      to={`/pokemon/${id}`}
      className={`flex items-center gap-3 rounded-2xl bg-white py-2 shadow-sm ring-1 ring-tinta/10 hover:shadow-md focus-visible:outline-2 focus-visible:outline-tinta ${
        direita ? 'flex-row-reverse pr-2 pl-4 text-right' : 'pr-4 pl-2'
      }`}
    >
      <ImagemPokemon id={id} nome="" className="w-12" />
      <span>
        <span className="block text-xs text-tinta/60">
          {rotulo} {numero(id)}
        </span>
        <span className="font-display text-lg">{nome ?? '...'}</span>
      </span>
    </Link>
  )
}

// Mostra na tela o que o useParams leu da URL (pedido na Parte 3)
function LeituraUrl({ pathname, id }) {
  return (
    <div className="mt-6 w-full rounded-xl bg-tinta p-4 text-left text-sm text-white">
      <p className="text-white/60">Lido da URL com useParams</p>
      <p className="mt-1 break-all">
        <span className="text-white/60">Endereço:</span> {pathname}
      </p>
      <p className="break-all">
        <span className="text-white/60">ID:</span>{' '}
        <strong className="font-display text-lg text-[#F7D02C]">{id}</strong>
      </p>
    </div>
  )
}
