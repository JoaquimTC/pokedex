import { Link } from 'react-router-dom'
import ImagemPokemon from './ImagemPokemon'
import Inclina3D from './Inclina3D'
import SeloTipo from './SeloTipo'
import { numero } from '../api/pokeapi'
import { TIPOS } from '../data/tipos'

export default function CartaoPokemon({ pokemon }) {
  const cor = TIPOS[pokemon.tipos[0]]?.cor ?? '#999999'

  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-tinta shadow-[0_6px_0_rgb(0_0_0/0.2)] transition-transform focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#ffd23f] motion-reduce:transition-none"
    >
      <Inclina3D forca={22}>
        <div className="relative grid place-items-center px-6 pt-7 pb-3 [transform-style:preserve-3d]" style={{ background: `linear-gradient(160deg, ${cor}40, ${cor}14)` }}>
          <span className="absolute top-2 left-3 font-tela text-2xl text-tinta/50">{numero(pokemon.id)}</span>
          <span className="absolute bottom-3 h-4 w-24 rounded-[50%] bg-black/15 blur-sm" aria-hidden="true" />
          <ImagemPokemon
            id={pokemon.id}
            nome={pokemon.nome}
            className="relative w-36 drop-shadow-[0_10px_10px_rgb(0_0_0/0.25)] [transform:translateZ(40px)]"
          />
        </div>
      </Inclina3D>
      <div className="flex flex-1 flex-col gap-2 border-b-4 p-4" style={{ borderColor: cor }}>
        <h2 className="font-display text-2xl">{pokemon.nome}</h2>
        <div className="flex flex-wrap gap-1.5">
          {pokemon.tipos.map((t) => (
            <SeloTipo key={t} tipo={t} pequeno />
          ))}
        </div>
      </div>
    </Link>
  )
}

export function CartaoCarregando() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl bg-white/90 motion-reduce:animate-none">
      <div className="aspect-[4/3] bg-tinta/5" />
      <div className="flex flex-col gap-2 p-4">
        <div className="h-6 w-2/3 rounded bg-tinta/10" />
        <div className="h-4 w-1/3 rounded-full bg-tinta/10" />
      </div>
    </div>
  )
}
