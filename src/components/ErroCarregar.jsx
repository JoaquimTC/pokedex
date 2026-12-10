export default function ErroCarregar({ mensagem, onTentar }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl bg-white p-8 text-center text-tinta shadow-sm ring-1 ring-tinta/10">
      <p className="font-display text-2xl">Não deu para falar com a PokéAPI</p>
      <p className="text-tinta/70">
        Confira sua internet e tente de novo. <span className="text-tinta/50">({mensagem})</span>
      </p>
      <button onClick={onTentar} className="mt-2 rounded-full bg-tinta px-6 py-3 font-bold text-white">
        Tentar de novo
      </button>
    </div>
  )
}
