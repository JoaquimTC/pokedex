# Pokédex — App multi-página com React Router

Pokédex com os 1025 Pokémon de todas as gerações (de Kanto a Paldea), com o visual do aparelho: carcaça vermelha, lente azul, tela, direcional e o **grito** de cada Pokémon. Os dados, as imagens 3D e os sons vêm da [PokéAPI](https://pokeapi.co), uma API pública e gratuita.

**Como usar:** pesquise pelo nome ou pelo número (ex: `Pikachu` ou `25`). O Pokémon aparece na tela com o número da Pokédex e solta o grito. O botão preto toca o grito de novo, e dá para trocar entre o grito atual e o do Game Boy. O direcional e as setas ← → do teclado passam para o Pokémon anterior ou o próximo.

Feito com **React + Vite**, **React Router** e **Tailwind CSS**.

## Como rodar

```bash
npm install
npm run dev
```

Precisa de internet, porque os dados vêm da PokéAPI.

## Rotas

| Rota | Página | O que mostra |
|---|---|---|
| `/` | `Home` | A Pokédex com o Pokémon do dia e a pesquisa |
| `/pokemon` | `Listagem` | Os 1025 Pokémon, com busca e filtros por geração e tipo (48 por vez, com botão "Mostrar mais") |
| `/pokemon/:id` | `Detalhes` | A Pokédex aberta com o Pokémon do `id` da URL |
| `*` | `NaoEncontrado` | Página 404 para endereços que não existem |

## Estrutura

```
src/
├── main.jsx                 # BrowserRouter envolvendo o app
├── App.jsx                  # Routes e Route (rotas aninhadas no Layout)
├── api/pokeapi.js           # funções que buscam os dados na PokéAPI
├── hooks/
│   ├── useBusca.js          # useEffect que busca os dados e trata carregando/erro
│   └── useGrito.js          # toca o grito do Pokémon
├── components/
│   ├── Dex.jsx              # peças do aparelho: lente, tela, direcional
│   ├── DexEsquerda.jsx      # metade esquerda da Pokédex (tela + grito + busca)
│   ├── BuscaDex.jsx         # pesquisa por nome ou número
│   ├── Layout.jsx           # NavBar + <Outlet /> + Rodape
│   ├── NavBar.jsx           # NavLink com classe de ativo, menu no celular
│   ├── Rodape.jsx
│   ├── CartaoPokemon.jsx
│   ├── ImagemPokemon.jsx
│   ├── SeloTipo.jsx
│   └── ErroCarregar.jsx
├── pages/
│   ├── Home.jsx
│   ├── Listagem.jsx
│   ├── Detalhes.jsx         # useParams lendo o :id
│   └── NaoEncontrado.jsx
└── data/tipos.js            # os 18 tipos em português, com cores
```

## Parte 1 — Configuração do React Router

1. Instalação: `npm install react-router-dom`
2. Em `main.jsx`, o `<BrowserRouter>` envolve o `<App />`. Ele usa a History API do navegador para trocar a URL sem recarregar a página.
3. Em `App.jsx`, o `<Routes>` olha a URL atual e mostra o `<Route>` que combina com ela.

## Parte 2 — App multi-páginas

- **Páginas:** `Home`, `Listagem` e `Detalhes`, mais uma página 404.
- **NavBar fixa no topo** (`fixed top-0`), responsiva: no celular os links viram um menu que abre e fecha.
- **`NavLink`:** recebe `isActive` e aplica a classe de ativo (fundo branco) no link da página atual. O link "Início" usa `end` para não ficar ativo em todas as rotas.
- **Visual:** fundo azul com a Pokédex vermelha. Na página de detalhes ela aparece aberta, com as duas metades e a dobradiça no meio; no celular as metades ficam uma embaixo da outra.
- **`Outlet`:** todas as rotas estão aninhadas dentro do `Layout`. NavBar e rodapé são escritos uma vez só, e a página da rota aparece no lugar do `<Outlet />`.

## Parte 3 — Rota dinâmica com `useParams`

A rota `/pokemon/:id` tem um parâmetro. Em `Detalhes.jsx`:

```jsx
const { id } = useParams()
// ...depois busca na PokéAPI o Pokémon com esse id
```

A página mostra na tela o endereço e o ID lidos da URL (caixa "Lido da URL com useParams"). Se o ID não existir (ex: `/pokemon/999`), aparece uma mensagem com link para a lista.

A pesquisa da Pokédex também usa a rota dinâmica: ao buscar "Pikachu", o app navega para `/pokemon/25`, e a página de detalhes lê o `25` com o `useParams`.

**Extras:**
- modelos 3D do Pokémon HOME e versão shiny;
- modo **Girar 360°**: arraste o Pokémon para girar e ver a frente e as costas animadas (duas faces com `rotateY` e `backface-visibility`);
- a tela e os cartões inclinam em 3D acompanhando o mouse, com camadas em profundidades diferentes (`translateZ`);
- na página de detalhes a tampa direita da Pokédex abre girando na dobradiça;
- grito de cada Pokémon (versão atual e do Game Boy);
- setas do teclado trocam de Pokémon (`useEffect` com `addEventListener` e cleanup com `removeEventListener`);
- os filtros da listagem ficam na URL com `useSearchParams` (`/pokemon?tipo=fire`);
- o botão "Sortear Pokémon" usa `useNavigate`;
- a página de detalhes tem a linha de evolução (com as evoluções alternativas do Eevee) e links para o Pokémon anterior e o próximo;
- o `useEffect` do `useBusca` tem cleanup para ignorar respostas antigas quando o usuário troca de página antes de a busca terminar.

> As descrições aparecem em espanhol porque a PokéAPI não tem os textos da Pokédex em português.

## Parte 4 — Reflexão

### Qual a diferença entre o roteamento tradicional do HTML e o roteamento de uma SPA com React Router?

**No roteamento tradicional** cada página é um arquivo `.html` separado (`index.html`, `lista.html`, `detalhes.html`). Ao clicar num link, o navegador:

1. pede o arquivo novo ao servidor;
2. descarta a página atual inteira;
3. baixa e monta tudo de novo, inclusive cabeçalho, rodapé, CSS e JavaScript.

A tela pisca, o que estava na memória se perde (um filtro digitado, por exemplo) e partes iguais, como o menu, precisam ser repetidas em cada arquivo.

**Numa SPA com React Router** existe um único `index.html`. O JavaScript é carregado uma vez e:

1. o `NavLink` ou `Link` impede o recarregamento padrão do navegador;
2. o React Router muda a URL com a History API (`pushState`);
3. o `Routes` vê a nova URL e o React troca só o componente da página, dentro do `<Outlet />`.

A NavBar e o rodapé continuam na tela, a troca é instantânea e o estado do app é mantido. A URL continua funcionando normalmente: dá para copiar o link, usar o botão voltar e abrir `/pokemon/25` direto.

| | HTML tradicional | SPA com React Router |
|---|---|---|
| Arquivos | um `.html` por página | um `index.html` só |
| Ao clicar num link | recarrega a página inteira | troca só o componente |
| Header e footer | repetidos em cada arquivo | escritos uma vez no Layout |
| Estado da página | perdido a cada navegação | mantido |
| Páginas com dados variáveis | um arquivo para cada item | uma rota dinâmica (`/pokemon/:id`) |

Um cuidado da SPA: quando alguém abre `/pokemon/25` direto, o servidor precisa devolver o `index.html` mesmo assim. O `npm run dev` do Vite já faz isso. Em hospedagens como Vercel ou Netlify é preciso configurar esse redirecionamento.

---

Pokémon e os nomes dos personagens são marcas da Nintendo, Game Freak e Creatures. Este é um projeto de estudo, sem fins comerciais.
