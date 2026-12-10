import { useState } from 'react'
import { imagem } from '../api/pokeapi'

// Imagem oficial do Pokémon. Enquanto carrega, mostra uma silhueta.
export default function ImagemPokemon({ id, nome, className = '', prioridade = false }) {
  const [carregou, setCarregou] = useState(false)
  const [falhou, setFalhou] = useState(false)

  if (falhou) {
    return (
      <div className={`grid aspect-square place-items-center text-sm text-tinta/50 ${className}`}>
        Sem imagem
      </div>
    )
  }

  return (
    <img
      src={imagem(id)}
      alt={nome}
      width="475"
      height="475"
      loading={prioridade ? 'eager' : 'lazy'}
      onLoad={() => setCarregou(true)}
      onError={() => setFalhou(true)}
      className={`aspect-square object-contain transition-opacity duration-300 motion-reduce:transition-none ${
        carregou ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  )
}
