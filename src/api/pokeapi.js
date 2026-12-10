// Funções que buscam os dados na PokéAPI (https://pokeapi.co).
// Guardamos as respostas num cache para não pedir a mesma coisa duas vezes.

import { TIPOS } from '../data/tipos'

const API = 'https://pokeapi.co/api/v2'
export const TOTAL = 1025 // todas as gerações (1 a 9)

// Cada geração e o intervalo de números da Pokédex nacional
export const GERACOES = [
  { numero: 1, regiao: 'Kanto', de: 1, ate: 151 },
  { numero: 2, regiao: 'Johto', de: 152, ate: 251 },
  { numero: 3, regiao: 'Hoenn', de: 252, ate: 386 },
  { numero: 4, regiao: 'Sinnoh', de: 387, ate: 493 },
  { numero: 5, regiao: 'Unova', de: 494, ate: 649 },
  { numero: 6, regiao: 'Kalos', de: 650, ate: 721 },
  { numero: 7, regiao: 'Alola', de: 722, ate: 809 },
  { numero: 8, regiao: 'Galar', de: 810, ate: 905 },
  { numero: 9, regiao: 'Paldea', de: 906, ate: 1025 },
]

export function geracaoDe(id) {
  return GERACOES.find((g) => id >= g.de && id <= g.ate)
}

const cache = new Map()

function buscarJson(url) {
  if (!cache.has(url)) {
    const promessa = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`A PokéAPI respondeu ${r.status}`)
      return r.json()
    })
    // se der erro, tira do cache para poder tentar de novo
    promessa.catch(() => cache.delete(url))
    cache.set(url, promessa)
  }
  return cache.get(url)
}

const idDaUrl = (url) => Number(url.split('/').filter(Boolean).pop())

const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other'

// Estilos de imagem:
//  '3d'      -> render 3D do Pokémon HOME
//  'animado' -> modelo 3D animado (de frente)
//  'costas'  -> modelo 3D animado (de costas)
//  'arte'    -> arte oficial 2D
export function imagem(id, estilo = '3d', shiny = false) {
  const s = shiny ? 'shiny/' : ''
  if (estilo === 'animado') return `${SPRITES}/showdown/${s}${id}.gif`
  if (estilo === 'costas') return `${SPRITES}/showdown/back/${s}${id}.gif`
  if (estilo === 'arte') return `${SPRITES}/official-artwork/${s}${id}.png`
  return `${SPRITES}/home/${s}${id}.png`
}

// Acha um Pokémon da lista pelo nome ou número digitado
export function procurar(lista, texto) {
  const termo = texto.trim().toLowerCase().replace(/^(#|n[ºo°]\.?\s*)/, '')
  if (!termo) return null
  if (/^\d+$/.test(termo)) return lista.find((p) => p.id === Number(termo)) ?? null
  return (
    lista.find((p) => p.nome.toLowerCase() === termo) ??
    lista.find((p) => p.nome.toLowerCase().startsWith(termo)) ??
    lista.find((p) => p.nome.toLowerCase().includes(termo)) ??
    null
  )
}

export function numero(id) {
  return `#${String(id).padStart(3, '0')}`
}

const NOMES_ESPECIAIS = {
  'nidoran-f': 'Nidoran ♀',
  'nidoran-m': 'Nidoran ♂',
  'mr-mime': 'Mr. Mime',
  'mr-rime': 'Mr. Rime',
  'mime-jr': 'Mime Jr.',
  farfetchd: "Farfetch'd",
  sirfetchd: "Sirfetch'd",
  'ho-oh': 'Ho-Oh',
  'porygon-z': 'Porygon-Z',
  'type-null': 'Type: Null',
  'jangmo-o': 'Jangmo-o',
  'hakamo-o': 'Hakamo-o',
  'kommo-o': 'Kommo-o',
  flabebe: 'Flabébé',
  'wo-chien': 'Wo-Chien',
  'chien-pao': 'Chien-Pao',
  'ting-lu': 'Ting-Lu',
  'chi-yu': 'Chi-Yu',
}

const maiuscula = (p) => p.charAt(0).toUpperCase() + p.slice(1)

// "tapu-koko" vira "Tapu Koko", "iron-valiant" vira "Iron Valiant"
export function nomeBonito(nome) {
  return NOMES_ESPECIAIS[nome] ?? nome.split('-').map(maiuscula).join(' ')
}

// Lista de todos os Pokémon, cada um com seus tipos.
// Usamos a lista de espécies porque ela traz o nome limpo ("deoxys" e não "deoxys-normal").
// A lista em si não traz os tipos, então buscamos as 18 páginas de tipo.
export async function buscarLista() {
  const [lista, ...porTipo] = await Promise.all([
    buscarJson(`${API}/pokemon-species?limit=${TOTAL}`),
    ...Object.keys(TIPOS).map((t) => buscarJson(`${API}/type/${t}`)),
  ])

  const tiposDe = {}
  Object.keys(TIPOS).forEach((tipo, i) => {
    for (const { pokemon, slot } of porTipo[i].pokemon) {
      const id = idDaUrl(pokemon.url)
      if (id <= TOTAL) (tiposDe[id] ??= []).push({ tipo, slot })
    }
  })

  return lista.results
    .map(({ name, url }) => {
      const id = idDaUrl(url)
      const tipos = (tiposDe[id] ?? []).sort((a, b) => a.slot - b.slot).map((t) => t.tipo)
      return { id, nome: nomeBonito(name), tipos }
    })
    .sort((a, b) => a.id - b.id)
}

function textoEm(lista, campo) {
  const item =
    lista.find((e) => e.language.name === 'es') ?? lista.find((e) => e.language.name === 'en')
  return item ? item[campo].replace(/[\f\n­]+/g, ' ').trim() : ''
}

// Transforma a árvore de evolução em estágios:
// Eevee vira [[Eevee], [Vaporeon, Jolteon, Flareon]]
function estagiosDaEvolucao(no, nivel = 0, estagios = []) {
  const id = idDaUrl(no.species.url)
  if (id <= TOTAL) (estagios[nivel] ??= []).push({ id, nome: nomeBonito(no.species.name) })
  no.evolves_to.forEach((filho) => estagiosDaEvolucao(filho, nivel + 1, estagios))
  return estagios.filter(Boolean)
}

// Tudo o que a página de detalhes precisa sobre um Pokémon
export async function buscarPokemon(id) {
  const [poke, especie] = await Promise.all([
    buscarJson(`${API}/pokemon/${id}`),
    buscarJson(`${API}/pokemon-species/${id}`),
  ])
  const cadeia = await buscarJson(especie.evolution_chain.url)

  return {
    id: poke.id,
    nome: nomeBonito(especie.name),
    geracao: geracaoDe(poke.id),
    tipos: poke.types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name),
    altura: poke.height / 10, // vem em decímetros
    peso: poke.weight / 10, // vem em hectogramas
    habilidades: poke.abilities.map((a) => a.ability.name.replace('-', ' ')),
    stats: poke.stats.map((s) => ({ nome: s.stat.name, valor: s.base_stat })),
    categoria: textoEm(especie.genera, 'genus'),
    descricao: textoEm(especie.flavor_text_entries, 'flavor_text'),
    evolucao: estagiosDaEvolucao(cadeia.chain),
    grito: { atual: poke.cries?.latest, classico: poke.cries?.legacy },
  }
}
