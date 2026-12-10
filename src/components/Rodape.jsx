import { Link } from 'react-router-dom'

export default function Rodape() {
  return (
    <footer className="bg-azul-escuro text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <Link to="/" className="font-display text-lg text-white">Pokédex</Link>
          {' '}— os 1025 Pokémon, da 1ª à 9ª geração.
        </p>
        <p>
          Dados e imagens da{' '}
          <a href="https://pokeapi.co" className="font-bold text-white underline-offset-2 hover:underline">PokéAPI</a>.
          Pokémon é marca da Nintendo, Game Freak e Creatures. Projeto de estudo.
        </p>
      </div>
    </footer>
  )
}
