import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CartaoPokemon, { CartaoCarregando } from '../components/CartaoPokemon'
import ErroCarregar from '../components/ErroCarregar'
import { GERACOES, buscarLista } from '../api/pokeapi'
import { TIPOS } from '../data/tipos'
import { useBusca } from '../hooks/useBusca'

const POR_VEZ = 48 // quantos cartões aparecem por vez

// Os filtros ficam na URL (?geracao=1&tipo=fire&busca=char), então dá para
// compartilhar o link já filtrado e o botão "voltar" funciona.
export default function Listagem() {
  const [params, setParams] = useSearchParams()
  const tipo = params.get('tipo') ?? ''
  const busca = params.get('busca') ?? ''
  const geracao = GERACOES.find((g) => String(g.numero) === params.get('geracao'))
  // quantos cartões mostrar; volta para o começo quando os filtros mudam
  const filtrosAtuais = params.toString()
  const [mostrar, setMostrar] = useState({ filtros: filtrosAtuais, qtd: POR_VEZ })
  const qtd = mostrar.filtros === filtrosAtuais ? mostrar.qtd : POR_VEZ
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
      (!geracao || (p.id >= geracao.de && p.id <= geracao.ate)) &&
      (!tipo || p.tipos.includes(tipo)) &&
      (p.nome.toLowerCase().includes(termo) || String(p.id) === termo.replace('#', '')),
  )
  const tiposExistentes = Object.keys(TIPOS).filter((t) => !lista || lista.some((p) => p.tipos.includes(t)))

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl">Pokémon</h1>
        {lista && (
          <p className="text-white/75" aria-live="polite">
            {filtrados.length === lista.length
              ? `${lista.length} Pokémon`
              : `Mostrando ${filtrados.length} de ${lista.length}`}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-dex p-4 shadow-[0_8px_0_var(--color-dex-escuro)] sm:p-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="busca" className="text-sm font-bold text-white">Buscar pelo nome ou número</label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => mudarFiltro('busca', e.target.value)}
            placeholder="Ex: Pikachu ou 25"
            autoComplete="off"
            className="h-12 rounded-lg border-4 border-black/60 bg-tela px-3 font-tela text-2xl text-led placeholder:text-led/40 outline-none focus:border-lente"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por geração">
          {[{ numero: '', regiao: 'Todas' }, ...GERACOES].map((g) => {
            const ativo = (geracao?.numero ?? '') === g.numero
            return (
              <button
                key={g.regiao}
                onClick={() => mudarFiltro('geracao', g.numero)}
                aria-pressed={ativo}
                className={`flex min-h-10 items-center gap-1.5 rounded-lg px-3 font-bold transition-colors ${
                  ativo ? 'bg-azul text-white ring-2 ring-white' : 'bg-dex-escuro text-white hover:bg-black/30'
                }`}
              >
                {g.numero && <span className="font-tela text-xl leading-none text-led">{g.numero}ª</span>}
                {g.regiao}
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
          <button
            onClick={() => mudarFiltro('tipo', '')}
            aria-pressed={!tipo}
            className={`min-h-10 rounded-full px-4 font-bold transition-colors ${
              !tipo ? 'bg-white text-dex' : 'bg-dex-escuro text-white hover:bg-black/30'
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
                    : { background: 'var(--color-dex-escuro)', color: '#fff' }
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
        <>
          <ul className="mt-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtrados.slice(0, qtd).map((p) => (
              <li key={p.id}>
                <CartaoPokemon pokemon={p} />
              </li>
            ))}
          </ul>
          {filtrados.length > qtd && (
            <div className="mt-8 flex flex-col items-center gap-2">
              <button
                onClick={() => setMostrar({ filtros: filtrosAtuais, qtd: qtd + POR_VEZ })}
                className="rounded-full bg-white px-6 py-3 font-bold text-dex shadow-[0_4px_0_rgb(0_0_0/0.25)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Mostrar mais {Math.min(POR_VEZ, filtrados.length - qtd)}
              </button>
              <p className="text-sm text-white/70">
                {qtd} de {filtrados.length} na tela
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-white/40 px-4 py-14 text-center">
          <p className="font-display text-2xl">Nenhum Pokémon encontrado</p>
          <p className="text-white/75">
            Nada combina com “{busca}”{tipo && ` no tipo ${TIPOS[tipo]?.nome}`}
            {geracao && ` na ${geracao.numero}ª geração`}.
          </p>
          <button onClick={() => setParams({}, { replace: true })} className="mt-2 rounded-full bg-white px-5 py-2.5 font-bold text-dex">
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  )
}
