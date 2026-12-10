// Peças do aparelho Pokédex desenhadas com Tailwind.
import { Link } from 'react-router-dom'
import ImagemPokemon from './ImagemPokemon'
import { numero } from '../api/pokeapi'

// Lente azul grande + três luzinhas no topo
export function Topo({ piscando = false }) {
  return (
    <div className="relative flex items-start gap-4 px-5 pt-5 pb-6">
      <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-white shadow-[0_4px_0_rgb(0_0_0/0.25)] sm:h-24 sm:w-24">
        <div className="relative h-[80%] w-[80%] rounded-full bg-gradient-to-br from-[#8fd3ff] via-lente to-[#0f5fc4] ring-4 ring-[#0b3f8a]">
          <span className="absolute top-[18%] left-[22%] h-[26%] w-[26%] rounded-full bg-white/80" />
          {piscando && <span className="anima-pisca absolute inset-0 rounded-full bg-white/40" />}
        </div>
      </div>
      <div className="mt-1 flex gap-2" aria-hidden="true">
        <span className="h-4 w-4 rounded-full bg-[#ff4b4b] ring-2 ring-black/40" />
        <span className="h-4 w-4 rounded-full bg-[#ffd23f] ring-2 ring-black/40" />
        <span className="h-4 w-4 rounded-full bg-[#31d158] ring-2 ring-black/40" />
      </div>
      {/* degrau característico da tampa */}
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-dex-escuro [clip-path:polygon(0_0,55%_0,62%_100%,100%_100%,100%_100%,0_100%)]" />
    </div>
  )
}

// Tela principal: imagem do Pokémon, número e nome
export function Tela({ id, nome, cor = '#3aa6f2', carregando = false, mensagem, tocando = false }) {
  return (
    <div className="rounded-xl rounded-bl-[2.5rem] bg-moldura p-4 pb-3 shadow-[inset_0_-4px_0_rgb(0_0_0/0.15)]">
      <div className="mb-2 flex justify-center gap-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-dex" />
        <span className="h-2 w-2 rounded-full bg-dex" />
      </div>

      <div className="linhas-tela relative aspect-[4/3] overflow-hidden rounded-md bg-tela ring-4 ring-black/70">
        <div className="absolute inset-0 opacity-40" style={{ background: `radial-gradient(circle at 50% 55%, ${cor}, transparent 65%)` }} />

        {mensagem ? (
          <div className="absolute inset-0 grid place-items-center p-4 text-center font-tela text-2xl leading-tight text-led">
            {mensagem}
          </div>
        ) : (
          <>
            {id && (
              <div key={id} className="anima-pulo absolute inset-x-0 top-[6%] bottom-[22%] grid place-items-center">
                <ImagemPokemon id={id} nome={nome ?? ''} prioridade className="h-full w-auto drop-shadow-[0_6px_10px_rgb(0_0_0/0.5)]" />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-black/45 px-3 py-1.5 font-tela text-led">
              <span className="text-2xl leading-none">{id ? numero(id) : '#---'}</span>
              <span className="truncate text-2xl leading-none uppercase">{carregando ? 'Lendo...' : nome}</span>
            </div>
          </>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className={`h-5 w-5 rounded-full bg-dex ring-2 ring-black/30 ${tocando ? 'anima-pisca' : ''}`} aria-hidden="true" />
        <span className="flex flex-col gap-1" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="block h-0.5 w-8 rounded bg-black/60" />
          ))}
        </span>
      </div>
    </div>
  )
}

// Botão redondo do grito + visor verde + direcional
export function Controles({ id, total, onGrito, tocando, podeTocar, versao, onVersao }) {
  const anterior = id > 1 ? id - 1 : null
  const proximo = id < total ? id + 1 : null

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 sm:gap-4">
      <button
        onClick={onGrito}
        disabled={!podeTocar}
        aria-label="Tocar o grito"
        title="Tocar o grito"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#222] text-white shadow-[0_4px_0_#000] transition-transform active:translate-y-1 active:shadow-none disabled:opacity-50 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4z" />
          <path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <div className="flex flex-col gap-2">
        <div className="flex gap-2" role="group" aria-label="Versão do grito">
          {[
            ['atual', 'Atual'],
            ['classico', 'Game Boy'],
          ].map(([chave, texto]) => (
            <button
              key={chave}
              onClick={() => onVersao(chave)}
              aria-pressed={versao === chave}
              className={`h-7 flex-1 rounded-full text-xs font-bold ring-2 ring-black/30 ${
                versao === chave ? 'bg-lente text-white' : 'bg-dex-escuro text-white/70'
              }`}
            >
              {texto}
            </button>
          ))}
        </div>
        <div className="flex h-10 items-center gap-1 rounded-md bg-[#2a8f3a] px-3 ring-2 ring-black/50" aria-hidden="true">
          {tocando ? (
            Array.from({ length: 14 }, (_, i) => (
              <span key={i} className="anima-onda h-6 w-1 rounded-sm bg-[#c6ffcf]" style={{ animationDelay: `${(i % 5) * 80}ms` }} />
            ))
          ) : (
            <span className="font-tela text-xl text-[#c6ffcf]">GRITO {versao === 'classico' ? 'GB' : ''}</span>
          )}
        </div>
      </div>

      {/* direcional: esquerda/direita trocam de Pokémon */}
      <div className="relative h-24 w-24" aria-label="Direcional">
        <div className="absolute inset-x-[33%] inset-y-0 rounded-md bg-[#222] shadow-[0_3px_0_#000]" />
        <div className="absolute inset-x-0 inset-y-[33%] rounded-md bg-[#222] shadow-[0_3px_0_#000]" />
        <SetaDirecional para={anterior} lado="esquerda" />
        <SetaDirecional para={proximo} lado="direita" />
        <span className="absolute top-[38%] left-[38%] h-[24%] w-[24%] rounded-full bg-black/40" aria-hidden="true" />
      </div>
    </div>
  )
}

function SetaDirecional({ para, lado }) {
  const posicao = lado === 'esquerda' ? 'left-0' : 'right-0'
  const rotulo = lado === 'esquerda' ? 'Pokémon anterior' : 'Próximo Pokémon'
  const seta = lado === 'esquerda' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'
  const classe = `absolute top-[33%] ${posicao} grid h-[34%] w-[34%] place-items-center rounded-md text-white/80`

  if (!para) return <span className={`${classe} opacity-30`} aria-hidden="true" />
  return (
    <Link to={`/pokemon/${para}`} aria-label={`${rotulo} (${numero(para)})`} className={`${classe} hover:text-white focus-visible:outline-2 focus-visible:outline-white`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d={seta} />
      </svg>
    </Link>
  )
}
