import { useEffect } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import DexEsquerda from '../components/DexEsquerda'
import ErroCarregar from '../components/ErroCarregar'
import ImagemPokemon from '../components/ImagemPokemon'
import { TOTAL, buscarLista, buscarPokemon, numero } from '../api/pokeapi'
import { TIPOS } from '../data/tipos'
import { useBusca } from '../hooks/useBusca'

const NOMES_STATS = {
  hp: 'VIDA',
  attack: 'ATAQUE',
  defense: 'DEFESA',
  'special-attack': 'AT. ESP.',
  'special-defense': 'DEF. ESP.',
  speed: 'VELOC.',
}

export default function Detalhes() {
  // PARTE 3 — useParams lê o :id da rota /pokemon/:id
  const { id } = useParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const n = Number(id)
  const valido = /^\d+$/.test(id) && n >= 1 && n <= TOTAL
  const { carregando, dados: poke, erro, tentarDeNovo } = useBusca(
    () => (valido ? buscarPokemon(n) : Promise.resolve(null)),
    id,
  )
  const { dados: lista } = useBusca(buscarLista, 'lista')

  // setas do teclado trocam de Pokémon, como no aparelho
  useEffect(() => {
    function aoApertar(e) {
      if (e.target.closest('input, textarea')) return
      if (e.key === 'ArrowLeft' && n > 1) navigate(`/pokemon/${n - 1}`)
      if (e.key === 'ArrowRight' && n < TOTAL) navigate(`/pokemon/${n + 1}`)
    }
    window.addEventListener('keydown', aoApertar)
    return () => window.removeEventListener('keydown', aoApertar) // cleanup
  }, [n, navigate])

  // só toca sozinho depois que a pessoa já interagiu com a página
  const podeAutoTocar = typeof navigator !== 'undefined' && navigator.userActivation?.hasBeenActive !== false

  return (
    <div className="relative mx-auto max-w-6xl px-3 py-8 sm:px-6">
      {/* brilho da cor do tipo atrás do aparelho */}
      <div
        className="pointer-events-none absolute inset-0 -z-0 opacity-60 blur-3xl transition-[background] duration-700"
        style={{ background: `radial-gradient(45% 50% at 30% 45%, ${poke ? TIPOS[poke.tipos[0]].cor : 'transparent'}, transparent 70%)` }}
        aria-hidden="true"
      />
      <div className="relative grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)] lg:gap-0 lg:[perspective:1800px]">
        <DexEsquerda
          id={valido ? n : null}
          poke={poke}
          carregando={carregando}
          lista={lista}
          autoTocar={podeAutoTocar}
          mensagem={!valido ? `NENHUM POKÉMON COM O NÚMERO ${String(id).toUpperCase()}` : erro ? 'SEM SINAL DA POKÉAPI' : null}
          className="lg:rounded-r-lg"
        />

        {/* dobradiça */}
        <div className="hidden flex-col justify-around py-16 lg:flex" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-24 rounded-md bg-dex-escuro shadow-inner" />
          ))}
        </div>

        <section aria-label="Dados do Pokémon" className="carcaca anima-abre relative flex flex-col rounded-3xl lg:rounded-l-lg">
          {/* tampa da metade direita */}
          <div className="relative hidden h-16 items-center justify-end gap-2 px-6 lg:flex" aria-hidden="true">
            <span className="h-2 w-10 rounded-full bg-black/25 shadow-[inset_0_1px_0_rgb(0_0_0/0.3)]" />
            <span className="h-2 w-10 rounded-full bg-black/25 shadow-[inset_0_1px_0_rgb(0_0_0/0.3)]" />
            <svg className="absolute inset-x-0 bottom-0 h-5 w-full" viewBox="0 0 400 20" preserveAspectRatio="none">
              <path d="M0 17 H160 L190 4 H400" fill="none" stroke="rgb(0 0 0 / 0.28)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              <path d="M0 19 H159 L189 6 H400" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="flex flex-col gap-5 p-5">
            {!valido ? (
              <Invalido id={id} pathname={pathname} />
            ) : erro ? (
              <ErroCarregar mensagem={erro} onTentar={tentarDeNovo} />
            ) : carregando || !poke ? (
              <Carregando />
            ) : (
              <Dados poke={poke} pathname={pathname} id={id} />
            )}
          </div>
        </section>
      </div>
      <p className="mt-10 text-center text-sm text-white/70">
        Dica: use as setas <kbd className="rounded bg-white/15 px-1.5">←</kbd> <kbd className="rounded bg-white/15 px-1.5">→</kbd> do teclado para passar os Pokémon.
      </p>
    </div>
  )
}

function TelaTexto({ children, className = '' }) {
  return (
    <div className={`linhas-tela relative rounded-lg bg-tela p-4 font-tela text-xl leading-snug text-led ring-4 ring-black/60 ${className}`}>
      {children}
    </div>
  )
}

function Dados({ poke, pathname, id }) {
  const total = poke.stats.reduce((s, x) => s + x.valor, 0)
  const teclas = [
    ['Altura', `${poke.altura.toLocaleString('pt-BR')} m`],
    ['Peso', `${poke.peso.toLocaleString('pt-BR')} kg`],
    ['Total', total],
    ['Número', numero(poke.id)],
  ]

  return (
    <>
      <TelaTexto>
        <p className="text-3xl leading-none uppercase">{poke.nome}</p>
        {poke.categoria && <p className="text-led/70">{poke.categoria}</p>}
        {poke.geracao && (
          <p className="text-led/70">
            {poke.geracao.numero}ª geração · {poke.geracao.regiao}
          </p>
        )}
        {poke.descricao && (
          <p lang="es" className="mt-3">
            {poke.descricao}
          </p>
        )}
      </TelaTexto>

      <div className="flex flex-wrap gap-2">
        {poke.tipos.map((t) => (
          <span
            key={t}
            className="rounded-lg px-4 py-1.5 font-bold shadow-[0_3px_0_rgb(0_0_0/0.35)]"
            style={{ background: TIPOS[t].cor, color: TIPOS[t].claro ? '#1E2A5A' : '#fff' }}
          >
            {TIPOS[t].nome}
          </span>
        ))}
      </div>

      {/* teclas azuis do aparelho, cada uma com um dado */}
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {teclas.map(([rotulo, valor]) => (
          <div key={rotulo} className="rounded-md bg-gradient-to-b from-[#5bb8ff] to-lente px-2 py-2 text-center shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_4px_0_#0b3f8a]">
            <dt className="text-xs font-bold text-white/80">{rotulo}</dt>
            <dd className="font-tela text-2xl leading-none text-white">{valor}</dd>
          </div>
        ))}
      </dl>

      <TelaTexto>
        <ul className="flex flex-col gap-1">
          {poke.stats.map((s) => (
            <li key={s.nome} className="grid grid-cols-[5.5rem_2.5rem_1fr] items-center gap-2">
              <span>{NOMES_STATS[s.nome] ?? s.nome}</span>
              <span className="text-right">{s.valor}</span>
              <span className="h-2.5 overflow-hidden rounded-sm bg-led/15">
                <span className="block h-full overflow-hidden" style={{ width: `${(s.valor / 255) * 100}%` }}>
                  <span key={poke.id} className="anima-enche block h-full bg-led shadow-[0_0_8px_var(--color-led)]" />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </TelaTexto>

      <div>
        <h2 className="mb-2 text-sm font-bold text-white">Evolução</h2>
        {poke.evolucao.length > 1 ? (
          <ol className="flex flex-wrap items-center gap-1.5">
            {poke.evolucao.map((estagio, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && (
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-white/70" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-label="evolui para">
                    <path d="M5 12h12M13 6l6 6-6 6" />
                  </svg>
                )}
                <ul className="flex flex-wrap gap-1.5">
                  {estagio.map((e) => (
                    <li key={e.id}>
                      <Link
                        to={`/pokemon/${e.id}`}
                        aria-current={e.id === poke.id ? 'page' : undefined}
                        className={`flex w-20 flex-col items-center rounded-lg bg-moldura p-1 text-center text-tinta shadow-[0_3px_0_rgb(0_0_0/0.3)] focus-visible:outline-2 focus-visible:outline-white ${
                          e.id === poke.id ? 'ring-4 ring-lente' : 'hover:bg-white'
                        }`}
                      >
                        <ImagemPokemon id={e.id} nome={e.nome} className="w-12" />
                        <span className="w-full truncate text-xs font-bold">{e.nome}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-white/80">{poke.nome} não evolui.</p>
        )}
      </div>

      <LeituraUrl pathname={pathname} id={id} />
    </>
  )
}

function Carregando() {
  return (
    <div className="flex animate-pulse flex-col gap-5 motion-reduce:animate-none" aria-label="Carregando dados">
      <div className="h-40 rounded-lg bg-black/20" />
      <div className="h-9 w-1/2 rounded-lg bg-black/15" />
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-14 rounded-md bg-black/15" />
        ))}
      </div>
      <div className="h-44 rounded-lg bg-black/20" />
    </div>
  )
}

function Invalido({ id, pathname }) {
  return (
    <>
      <TelaTexto>
        <p className="text-3xl">ERRO</p>
        <p className="mt-2">Esta Pokédex vai do 1 (Bulbasaur) ao {TOTAL} (Pecharunt). Pesquise um nome ou número válido.</p>
      </TelaTexto>
      <Link to="/pokemon" className="self-start rounded-lg bg-lente px-5 py-3 font-bold text-white shadow-[0_4px_0_#0b3f8a]">
        Ver todos os Pokémon
      </Link>
      <LeituraUrl pathname={pathname} id={id} />
    </>
  )
}

// Mostra na tela o que o useParams leu da URL (pedido na Parte 3)
function LeituraUrl({ pathname, id }) {
  return (
    <div className="mt-auto rounded-lg bg-black/25 p-3 font-tela text-lg leading-tight text-white">
      <p className="text-white/60">LIDO DA URL COM useParams</p>
      <p className="break-all">ENDEREÇO: {pathname}</p>
      <p className="break-all">
        ID: <span className="text-2xl text-[#ffd23f]">{id}</span>
      </p>
    </div>
  )
}
