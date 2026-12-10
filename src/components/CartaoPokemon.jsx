import { Link } from 'react-router-dom'
import ImagemPokemon from './ImagemPokemon'
import SeloTipo from './SeloTipo'
import { numero } from '../api/pokeapi'
import { TIPOS } from '../data/tipos'

export default function CartaoPokemon({ pokemon }) {
  const cor = TIPOS[pokemon.tipos[0]]?.cor ?? '#999999'

  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-tinta shadow-[0_6px_0_rgb(0_0_0/0.2)] transition-transform hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#ffd23f] motion-reduce:transition-none"
    >
      <div className="relative grid place-items-center px-6 pt-7 pb-2" style={{ background: `${cor}26` }}>
        <span className="absolute top-2 left-3 font-tela text-2xl text-tinta/50">{numero(pokemon.id)}</span>
        <ImagemPokemon
          id={pokemon.id}
          nome={pokemon.nome}
          className="w-36 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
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
