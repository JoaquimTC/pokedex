import { useState } from 'react'
import { imagem } from '../api/pokeapi'

// Imagem do Pokémon. Por padrão usa o render 3D do Pokémon HOME.
// Se a imagem escolhida não existir, cai para a arte oficial.
export default function ImagemPokemon({ id, nome, estilo = '3d', shiny = false, className = '', prioridade = false }) {
  const principal = imagem(id, estilo, shiny)
  const reserva = imagem(id, 'arte', shiny)

  // guardamos QUAL src carregou/falhou, para resetar sozinho quando o src muda
  const [carregou, setCarregou] = useState(null)
  const [falhas, setFalhas] = useState([])

  const src = falhas.includes(principal) ? reserva : principal
  const semImagem = falhas.includes(reserva) && src === reserva
  const animado = estilo === 'animado' || estilo === 'costas'

  if (semImagem) {
    return <div className={`grid aspect-square place-items-center text-sm opacity-60 ${className}`}>Sem imagem</div>
  }

  return (
    <img
      src={src}
      alt={nome}
      loading={prioridade ? 'eager' : 'lazy'}
      draggable="false"
      onLoad={() => setCarregou(src)}
      onError={() => setFalhas((f) => [...f, src])}
      className={`object-contain transition-opacity duration-300 motion-reduce:transition-none ${
        animado ? '[image-rendering:auto]' : 'aspect-square'
      } ${carregou === src ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
