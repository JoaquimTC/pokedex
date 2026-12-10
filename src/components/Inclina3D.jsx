import { useRef, useState } from 'react'

// Efeito 3D: o conteúdo inclina acompanhando o mouse (ou o dedo).
export default function Inclina3D({ children, className = '', forca = 18, desligado = false }) {
  const ref = useRef(null)
  const [giro, setGiro] = useState({ x: 0, y: 0, brilhoX: 50, brilhoY: 50, ativo: false })

  function mover(e) {
    if (desligado || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const caixa = ref.current.getBoundingClientRect()
    const px = (e.clientX - caixa.left) / caixa.width // 0..1
    const py = (e.clientY - caixa.top) / caixa.height
    setGiro({ x: (0.5 - py) * forca, y: (px - 0.5) * forca, brilhoX: px * 100, brilhoY: py * 100, ativo: true })
  }

  function sair() {
    setGiro({ x: 0, y: 0, brilhoX: 50, brilhoY: 50, ativo: false })
  }

  return (
    <div ref={ref} onPointerMove={mover} onPointerLeave={sair} className={`[perspective:900px] ${className}`}>
      <div
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={{
          transform: `rotateX(${giro.x}deg) rotateY(${giro.y}deg)`,
          transition: giro.ativo ? 'transform 60ms linear' : 'transform 500ms ease',
        }}
      >
        {children}
        {/* reflexo de luz que anda junto com o mouse */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay transition-opacity duration-300"
          style={{
            opacity: giro.ativo ? 1 : 0,
            background: `radial-gradient(circle at ${giro.brilhoX}% ${giro.brilhoY}%, rgb(255 255 255 / 0.45), transparent 55%)`,
          }}
        />
      </div>
    </div>
  )
}
