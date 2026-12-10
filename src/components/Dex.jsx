// Peças do aparelho Pokédex desenhadas com Tailwind.
import { Link } from 'react-router-dom'
import ImagemPokemon from './ImagemPokemon'
import Inclina3D from './Inclina3D'
import Girar360 from './Girar360'
import { numero } from '../api/pokeapi'

// Lente azul grande + três luzinhas no topo
export function Topo({ piscando = false }) {
  return (
    <div className="relative flex items-start gap-4 px-5 pt-5 pb-6">
      <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-gradient-to-b from-white to-[#d9d9d9] shadow-[0_4px_0_rgb(0_0_0/0.25),inset_0_-3px_0_rgb(0_0_0/0.1)] sm:h-24 sm:w-24">
        <div className="relative h-[80%] w-[80%] rounded-full bg-gradient-to-br from-[#8fd3ff] via-lente to-[#0f5fc4] ring-4 ring-[#0b3f8a]">
          <span className="absolute top-[18%] left-[22%] h-[26%] w-[26%] rounded-full bg-white/80" />
          <span className="absolute right-[20%] bottom-[16%] h-[12%] w-[12%] rounded-full bg-white/40" />
          {piscando && <span className="anima-pisca absolute inset-0 rounded-full bg-white/40" />}
        </div>
      </div>
      <div className="mt-1 flex gap-2" aria-hidden="true">
        <span className="h-4 w-4 rounded-full bg-[#ff4b4b] shadow-[inset_-2px_-2px_0_rgb(0_0_0/0.25),inset_2px_2px_0_rgb(255_255_255/0.5)] ring-2 ring-black/40" />
        <span className="h-4 w-4 rounded-full bg-[#ffd23f] shadow-[inset_-2px_-2px_0_rgb(0_0_0/0.25),inset_2px_2px_0_rgb(255_255_255/0.5)] ring-2 ring-black/40" />
        <span className="h-4 w-4 rounded-full bg-[#31d158] shadow-[inset_-2px_-2px_0_rgb(0_0_0/0.25),inset_2px_2px_0_rgb(255_255_255/0.5)] ring-2 ring-black/40" />
      </div>
      {/* degrau característico da tampa */}
      <svg className="absolute inset-x-0 bottom-0 h-5 w-full" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 4 H210 L240 17 H400" fill="none" stroke="rgb(0 0 0 / 0.28)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d="M0 6 H209 L239 19 H400" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

// Tela principal: imagem do Pokémon, número e nome
export function Tela({ id, nome, cor = '#3aa6f2', carregando = false, mensagem, tocando = false, estilo = '3d', shiny = false }) {

  return (
    <div className="rounded-xl rounded-bl-[2.5rem] bg-gradient-to-b from-[#f2f2f2] to-[#d6d6d6] p-4 pb-3 shadow-[inset_0_2px_0_#fff,inset_0_-4px_0_rgb(0_0_0/0.15),0_3px_0_rgb(0_0_0/0.2)]">
      <div className="mb-2 flex justify-center gap-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-dex" />
        <span className="h-2 w-2 rounded-full bg-dex" />
      </div>

      <Inclina3D className="aspect-[4/3] rounded-md" desligado={estilo === '360'}>
      <div className="linhas-tela relative h-full overflow-hidden rounded-md bg-tela ring-4 ring-black/70 [transform-style:preserve-3d]">
        <div className="absolute inset-0 opacity-40" style={{ background: `radial-gradient(circle at 50% 55%, ${cor}, transparent 65%)` }} />
        {/* chão em perspectiva, para dar profundidade */}
        <div
          className="absolute inset-x-[-20%] bottom-[-10%] h-[55%] opacity-30 [transform:rotateX(70deg)]"
          style={{ backgroundImage: 'linear-gradient(rgb(142 240 154 / 0.6) 1px, transparent 1px), linear-gradient(90deg, rgb(142 240 154 / 0.6) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
          aria-hidden="true"
        />

        {mensagem ? (
          <div className="absolute inset-0 grid place-items-center p-4 text-center font-tela text-2xl leading-tight text-led">
            {mensagem}
          </div>
        ) : (
          <>
            {id && estilo === '360' && (
              <div key={`${id}-${shiny}`} className="anima-pulo absolute inset-x-0 top-[2%] bottom-[14%]">
                <span className="absolute bottom-[4%] left-1/2 h-[10%] w-[40%] -translate-x-1/2 rounded-[50%] bg-black/50 blur-md" aria-hidden="true" />
                <Girar360 id={id} nome={nome ?? ''} shiny={shiny} />
              </div>
            )}
            {id && estilo !== '360' && (
              <div className="absolute inset-x-0 top-[5%] bottom-[16%] [transform:translateZ(30px)]">
                <div key={`${id}-${estilo}-${shiny}`} className="anima-pulo relative h-full w-full">
                  {/* sombra no chão */}
                  <span className="absolute bottom-[2%] left-1/2 h-[10%] w-[45%] -translate-x-1/2 rounded-[50%] bg-black/50 blur-md" aria-hidden="true" />
                  <ImagemPokemon
                    id={id}
                    nome={nome ?? ''}
                    estilo={estilo}
                    shiny={shiny}
                    prioridade
                    className="absolute inset-x-0 bottom-[4%] mx-auto h-[96%] w-full drop-shadow-[0_8px_12px_rgb(0_0_0/0.55)]"
                  />
                </div>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-black/45 px-3 py-1.5 font-tela text-led [transform:translateZ(30px)]">
              <span className="text-2xl leading-none">{id ? numero(id) : '#---'}</span>
              <span className="truncate text-2xl leading-none uppercase">{carregando ? 'Lendo...' : nome}</span>
            </div>
            {/* tela "ligando" a cada troca */}
            <span
              key={`varre-${id}-${estilo}-${shiny}`}
              className="anima-varre pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-led/25 to-transparent"
              aria-hidden="true"
            />
            {shiny &&
              [
                ['18%', '20%', '0s'],
                ['72%', '14%', '.4s'],
                ['82%', '52%', '.9s'],
                ['12%', '58%', '1.2s'],
                ['48%', '8%', '.7s'],
              ].map(([x, y, atraso]) => (
                <span
                  key={x + y}
                  className="anima-brilha pointer-events-none absolute text-2xl text-[#ffe680] [text-shadow:0_0_8px_#fff]"
                  style={{ left: x, top: y, animationDelay: atraso }}
                  aria-hidden="true"
                >
                  ✦
                </span>
              ))}
          </>
        )}
      </div>
      </Inclina3D>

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

// Botões para escolher como o Pokémon aparece na tela
const ESTILOS = [
  ['3d', '3D'],
  ['360', 'Girar 360°'],
  ['arte', 'Arte'],
]

export function SeletorVisual({ estilo, onEstilo, shiny, onShiny }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex flex-1 gap-1 rounded-lg bg-dex-escuro p-1" role="group" aria-label="Visual do Pokémon">
        {ESTILOS.map(([chave, texto]) => (
          <button
            key={chave}
            onClick={() => onEstilo(chave)}
            aria-pressed={estilo === chave}
            className={`h-9 min-w-0 flex-1 rounded-md px-2 text-sm font-bold transition-colors ${
              estilo === chave ? 'bg-white text-dex shadow' : 'text-white/80 hover:bg-white/10'
            }`}
          >
            {texto}
          </button>
        ))}
      </div>
      <button
        onClick={() => onShiny(!shiny)}
        aria-pressed={shiny}
        title="Mostrar a versão shiny (cores raras)"
        className={`h-11 rounded-lg px-3 text-sm font-bold ring-2 transition-colors ${
          shiny ? 'bg-[#ffd23f] text-tinta ring-[#ffd23f]' : 'bg-dex-escuro text-white/80 ring-black/20 hover:text-white'
        }`}
      >
        ✨ Shiny
      </button>
    </div>
  )
}
