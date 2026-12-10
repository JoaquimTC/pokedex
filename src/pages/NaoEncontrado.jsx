import { Link } from 'react-router-dom'
import ImagemPokemon from '../components/ImagemPokemon'

export default function NaoEncontrado() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-20 text-center">
      <ImagemPokemon id={54} nome="Psyduck confuso" className="w-44" />
      <h1 className="font-display text-4xl">Página não encontrada</h1>
      <p className="text-tinta/70">Até o Psyduck ficou confuso. Esse endereço não existe; confira a URL ou volte ao início.</p>
      <Link to="/" className="rounded-full bg-tinta px-6 py-3 font-bold text-white">
        Voltar ao início
      </Link>
    </div>
  )
}
