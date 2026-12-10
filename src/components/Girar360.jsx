import { useRef, useState } from 'react'
import ImagemPokemon from './ImagemPokemon'

// Pokémon com duas faces (frente e costas) num "objeto" 3D.
// Arraste para os lados para girar; ao soltar, ele para virado de frente ou de costas.
export default function Girar360({ id, nome, shiny }) {
  const [angulo, setAngulo] = useState(0)
  const [arrastando, setArrastando] = useState(false)
  const inicio = useRef(null)

  function apertar(e) {
    e.currentTarget.setPointerCapture(e.pointerId)
    inicio.current = { x: e.clientX, angulo }
    setArrastando(true)
  }

  function mover(e) {
    if (!inicio.current) return
    setAngulo(inicio.current.angulo + (e.clientX - inicio.current.x) * 0.9)
  }

  function soltar() {
    if (!inicio.current) return
    inicio.current = null
    setArrastando(false)
    setAngulo((a) => Math.round(a / 180) * 180) // encaixa na frente ou nas costas
  }

  const deCostas = Math.round(angulo / 180) % 2 !== 0

  return (
    <div className="absolute inset-0 [perspective:700px]">
      <div
        onPointerDown={apertar}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        className={`relative h-full w-full touch-pan-y select-none [transform-style:preserve-3d] ${arrastando ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{
          transform: `rotateY(${angulo}deg)`,
          transition: arrastando ? 'none' : 'transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        {[
          ['animado', 'rotateY(0deg)'],
          ['costas', 'rotateY(180deg)'],
        ].map(([estilo, giro]) => (
          <div key={estilo} className="absolute inset-0 grid place-items-center [backface-visibility:hidden]" style={{ transform: giro }}>
            <ImagemPokemon
              id={id}
              nome={estilo === 'animado' ? nome : `${nome} de costas`}
              estilo={estilo}
              shiny={shiny}
              prioridade
              className="pointer-events-none h-[72%] w-auto drop-shadow-[0_10px_12px_rgb(0_0_0/0.6)]"
            />
          </div>
        ))}
      </div>

      <button
        onClick={() => setAngulo((a) => a + 180)}
        aria-label={deCostas ? 'Virar o Pokémon de frente' : 'Virar o Pokémon de costas'}
        title="Girar"
        className="absolute top-2 right-2 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-led ring-1 ring-led/40 hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-led"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 12a8 8 0 11-2.3-5.7M20 4v5h-5" />
        </svg>
      </button>
      <p className="pointer-events-none absolute top-3 left-3 font-tela text-lg text-led/70">
        {deCostas ? 'COSTAS' : 'FRENTE'} · ARRASTE PARA GIRAR
      </p>
    </div>
  )
}
