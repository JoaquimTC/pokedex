import { useEffect, useState } from 'react'
import { Controles, SeletorVisual, Tela, Topo } from './Dex'
import BuscaDex from './BuscaDex'
import { TOTAL } from '../api/pokeapi'
import { TIPOS } from '../data/tipos'
import { useGrito } from '../hooks/useGrito'

// Metade esquerda do aparelho: lente, tela, grito, direcional e busca.
export default function DexEsquerda({ id, poke, carregando, lista, mensagem, autoTocar = false, className = '' }) {
  const { tocar, tocando } = useGrito()
  const [versao, setVersao] = useState('atual')
  const [naoAchou, setNaoAchou] = useState(null) // { texto, id }
  const [estilo, setEstilo] = useState('3d')
  const [shiny, setShiny] = useState(false)

  const urlGrito = poke?.grito?.[versao] ?? poke?.grito?.atual

  // toca o grito sozinho quando um Pokémon novo aparece na tela
  useEffect(() => {
    if (autoTocar && poke?.grito?.atual) tocar(poke.grito.atual)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoTocar, poke?.id])

  const avisoBusca = naoAchou && naoAchou.id === id ? `NADA ENCONTRADO PARA "${naoAchou.texto.toUpperCase()}"` : null

  return (
    <section
      aria-label="Pokédex"
      className={`carcaca flex flex-col rounded-3xl ${className}`}
    >
      <Topo piscando={tocando || carregando} />
      <div className="flex flex-col gap-5 px-5 pb-6">
        <Tela
          id={id}
          nome={poke?.nome ?? lista?.find((p) => p.id === id)?.nome}
          cor={poke ? TIPOS[poke.tipos[0]].cor : undefined}
          carregando={carregando}
          mensagem={avisoBusca ?? mensagem}
          tocando={tocando}
          estilo={estilo}
          shiny={shiny}
        />
        {id && !mensagem && !avisoBusca && (
          <SeletorVisual estilo={estilo} onEstilo={setEstilo} shiny={shiny} onShiny={setShiny} />
        )}
        {id && !mensagem && (
          <Controles
            id={id}
            total={TOTAL}
            onGrito={() => tocar(urlGrito)}
            tocando={tocando}
            podeTocar={Boolean(urlGrito)}
            versao={versao}
            onVersao={(v) => {
              setVersao(v)
              tocar(poke?.grito?.[v] ?? poke?.grito?.atual)
            }}
          />
        )}
        <BuscaDex lista={lista} onNaoAchou={(texto) => setNaoAchou({ texto, id })} />
      </div>
    </section>
  )
}
