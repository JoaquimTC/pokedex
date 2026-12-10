import { useEffect, useState } from 'react'

// Hook que roda uma busca assíncrona e devolve { carregando, dados, erro }.
// `chave` diz quando buscar de novo (ex: o id do Pokémon mudou).
export function useBusca(buscar, chave) {
  const [tentativa, setTentativa] = useState(0)
  const id = `${chave}|${tentativa}`
  const [resultado, setResultado] = useState({ id: null })

  useEffect(() => {
    let ativo = true

    buscar().then(
      (dados) => ativo && setResultado({ id, dados }),
      (e) => ativo && setResultado({ id, erro: e.message }),
    )

    // cleanup: se o usuário trocar de página antes da resposta chegar,
    // ignoramos a resposta antiga (evita mostrar o Pokémon errado)
    return () => {
      ativo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const pronto = resultado.id === id
  return {
    carregando: !pronto,
    dados: pronto ? resultado.dados : null,
    erro: pronto ? resultado.erro : null,
    tentarDeNovo: () => setTentativa((t) => t + 1),
  }
}
