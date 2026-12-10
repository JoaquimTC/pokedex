import { useSearchParams } from 'react-router-dom'
import CartaoPokemon, { CartaoCarregando } from '../components/CartaoPokemon'
import ErroCarregar from '../components/ErroCarregar'
import { buscarLista } from '../api/pokeapi'
import { TIPOS } from '../data/tipos'
import { useBusca } from '../hooks/useBusca'

// Os filtros ficam na URL (?tipo=fire&busca=char), então dá para
// compartilhar o link já filtrado e o botão "voltar" funciona.
export default function Listagem() {
  const [params, setParams] = useSearchParams()
  const tipo = params.get('tipo') ?? ''
  const busca = params.get('busca') ?? ''
  const { carregando, dados: lista, erro, tentarDeNovo } = useBusca(buscarLista, 'lista')

  function mudarFiltro(chave, valor) {
    const novos = new URLSearchParams(params)
    if (valor) novos.set(chave, valor)
    else novos.delete(chave)
    setParams(novos, { replace: true })
  }

  const termo = busca.trim().toLowerCase()
  const filtrados = (lista ?? []).filter(
    (p) =>
      (!tipo || p.tipos.includes(tipo)) &&
      (p.nome.toLowerCase().includes(termo) || String(p.id) === termo.replace('#', '')),
  )
  const tiposExistentes = Object.keys(TIPOS).filter((t) => !lista || lista.some((p) => p.tipos.includes(t)))

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl">Pokémon</h1>
        {lista && (
          <p className="text-tinta/60" aria-live="polite">
            {filtrados.length === lista.length
              ? `${lista.length} Pokémon`
              : `Mostrando ${filtrados.length} de ${lista.length}`}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-tinta/10 sm:p-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="busca" className="text-sm font-bold">Buscar pelo nome ou número</label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => mudarFiltro('busca', e.target.value)}
            placeholder="Ex: Pikachu ou 25"
            autoComplete="off"
            className="h-11 rounded-xl border-2 border-tinta/15 bg-papel px-4 text-base outline-none focus:border-tinta"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
          <button
            onClick={() => mudarFiltro('tipo', '')}
            aria-pressed={!tipo}
            className={`min-h-10 rounded-full px-4 font-bold transition-colors ${
              !tipo ? 'bg-tinta text-white' : 'bg-papel text-tinta hover:bg-tinta/10'
            }`}
          >
            Todos
          </button>
          {tiposExistentes.map((chave) => {
            const t = TIPOS[chave]
            const ativo = tipo === chave
            return (
              <button
                key={chave}
                onClick={() => mudarFiltro('tipo', ativo ? '' : chave)}
                aria-pressed={ativo}
                className="flex min-h-10 items-center gap-2 rounded-full px-4 font-bold transition-colors"
                style={
                  ativo
                    ? { background: t.cor, color: t.claro ? '#1E2A5A' : '#fff' }
                    : { background: '#F6F4EF', color: '#1E2A5A' }
                }
              >
                {!ativo && <span className="h-3 w-3 rounded-full" style={{ background: t.cor }} aria-hidden="true" />}
                {t.nome}
              </button>
            )
          })}
        </div>
      </div>

      {erro ? (
        <div className="mt-8">
          <ErroCarregar mensagem={erro} onTentar={tentarDeNovo} />
        </div>
      ) : carregando ? (
        <ul className="mt-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" aria-label="Carregando Pokémon">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i}>
              <CartaoCarregando />
            </li>
          ))}
        </ul>
      ) : filtrados.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtrados.map((p) => (
            <li key={p.id}>
              <CartaoPokemon pokemon={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-tinta/20 px-4 py-14 text-center">
          <p className="font-display text-2xl">Nenhum Pokémon encontrado</p>
          <p className="text-tinta/60">
            Nada combina com “{busca}”{tipo && ` no tipo ${TIPOS[tipo]?.nome}`}.
          </p>
          <button onClick={() => setParams({}, { replace: true })} className="mt-2 rounded-full bg-tinta px-5 py-2.5 font-bold text-white">
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  )
}
