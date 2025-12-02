# 🛒 Mini E-commerce Interativo

Projeto front-end **intermediário** em **HTML, CSS e JavaScript puro**, inspirado em UIs modernas (Apple Store, Notion e dashboards premium).

Focado em:

- Layout responsivo e minimalista
- Arquitetura JS modular
- Temas dinâmicos (Dark / Light / Creative)
- Carrinho lateral com animações suaves
- Persistência em `localStorage`

---

## ✨ Funcionalidades

### Produtos

- Carregados dinamicamente a partir de [`data/products.json`](data/products.json)
- Renderização automática dos cards de produto
- Cards com:
  - Miniatura
  - Nome
  - Categoria
  - Preço
  - Botão **“+ Carrinho”**

### Filtros

- **Busca por texto** (campo de pesquisa no topo)
- **Filtro por categoria** (pills dinâmicos)
- **Filtro por faixa de preço** (slider `range` com label “Até R$ X,XX”)

### Carrinho lateral

- Carrinho **deslizante** (sidebar)
- Lista de itens com:
  - Miniatura
  - Nome
  - Preço unitário
  - Quantidade com botões `+` e `-`
  - Botão de remover item
- Total calculado automaticamente
- Botão **“Finalizar compra”** (mock) que:
  - Exibe uma confirmação `confirm()`
  - Limpa o carrinho
  - Mostra um *toast* de sucesso

### Persistência

- **Carrinho** salvo em `localStorage`
- **Tema escolhido** (dark / light / creative) salvo em `localStorage`

### Temas

- **Dark**: foco em contraste alto, estilo dashboard premium
- **Light**: estilo Notion / Apple Store, fundo claro e clean
- **Creative**: gradientes e cores mais vivas (accent em laranja e azul)

### UX Premium

- Animações suaves:
  - Hover em cards
  - Sombra e “lift” nos elementos
  - Entrada/saída de *toasts*
- Versão mobile com:
  - Carrinho em overlay deslizante
  - Topbar quebrando em duas linhas
  - Filtros empilhados

---

## 🧱 Estrutura de diretórios

```text
mini-ecommerce/
│── index.html
│
│── css/
│     ├── styles-dark.css
│     ├── styles-light.css
│     └── styles-creative.css
│
│── js/
│     ├── app.js
│     ├── cart.js
│     ├── products.js
│     ├── ui.js
│     ├── filters.js
│     └── theme.js
│
│── data/
│     └── products.json
│
│── assets/
│     ├── icons/
│     └── img/
```

---

## 🔌 Tecnologias utilizadas

- **HTML5**  
- **CSS3** (responsivo, variáveis de tema, animações)
- **JavaScript ES Modules**
  - `import` / `export` entre arquivos
  - `fetch` para carregar `products.json`
  - `localStorage` para persistência

---

## 🚀 Como executar o projeto

> ⚠️ Importante: como o projeto usa `fetch("data/products.json")`, em alguns navegadores o `file://` pode bloquear a requisição.  
> Recomenda-se subir um servidor local simples.

### Opção 1 – `npx serve` (Node.js)

```bash
# dentro de mini-ecommerce/
npx serve .
```

Abra no navegador:

```text
http://localhost:3000
```

### Opção 2 – Extensão “Live Server” (VS Code)

1. Abra a pasta `mini-ecommerce` no VS Code  
2. Clique com o botão direito em `index.html`  
3. Selecione **“Open with Live Server”**

---

## 🧩 Módulos JavaScript

### `js/app.js`

- **Ponto de entrada** da aplicação
- Inicializa:
  - Tema (`initTheme`)
  - UI (`initUI`)
  - Carrinho (`initCart`, `subscribeCart`)
  - Side bar do carrinho
  - Inputs de filtro
- Faz:
  - `loadProducts()` → obtém produtos de `products.json`
  - Renderização inicial de categorias e produtos
  - Bind do botão “+ Carrinho”
  - Lógica do botão de **checkout** (mock)

### `js/products.js`

Responsável por tudo que é dados de produtos:

- `loadProducts()`  
  - Faz `fetch("data/products.json")`
  - Armazena os produtos em memória
- `getAllProducts()`  
  - Retorna todos os produtos carregados
- `getCategories()`  
  - Gera a lista de categorias únicas + `"Todos"`
- `getProductById(id)`  
  - Usado quando o usuário clica em “+ Carrinho”

### `js/cart.js`

Gerencia o estado do carrinho + `localStorage`:

- Estado interno `cartItems`
- `initCart()`  
  - Lê o carrinho salvo em `localStorage`
- `subscribeCart(callback)`  
  - Permite que a UI se inscreva para atualizações
- Operações principais:
  - `addToCart(product)`
  - `increaseQty(id)`
  - `decreaseQty(id)`
  - `removeFromCart(id)`
  - `clearCart()`
- Helpers:
  - `getCartTotal()`
  - `getCartItemCount()`

### `js/ui.js`

Responsável pela interface e animações:

- `initUI()`  
  - Cache de elementos principais (`productsGrid`, `cartItemsContainer`, `toastContainer`, etc.)
- Produtos:
  - `renderProducts(products)`
  - `bindAddToCartHandlers(onAddToCart)`
- Carrinho:
  - `renderCart(cartSnapshot)`
  - `bindCartItemHandlers()` (botões `+`, `-` e remover)
- Toasts:
  - `showToast(message)`
- Helpers:
  - `formatCurrency(value)` – sempre formata em BRL

### `js/filters.js`

Centraliza o estado de filtros:

- Estado:
  - `searchText`
  - `category`
  - `maxPrice`
- Setters:
  - `setSearchText(text)`
  - `setCategory(category)`
  - `setMaxPrice(maxPrice)`
- Aplicação dos filtros:
  - `applyFilters(products)` → retorna um novo array filtrado

### `js/theme.js`

Tudo relacionado a temas:

- `THEME_MAP` → mapeia `"dark" | "light" | "creative"` para arquivos CSS
- `initTheme()`  
  - Lê o tema salvo em `localStorage`
  - Atualiza o `<link id="themeStylesheet">`
  - Seta estado visual nos botões `.theme-btn`
- `applyTheme(theme)`  
  - Atualiza `href` do link
  - Persiste em `localStorage`

---

## 🎨 Temas

Cada tema tem seu próprio arquivo CSS:

- `styles-dark.css`
- `styles-light.css`
- `styles-creative.css`

Todos seguem o mesmo padrão:

1. Bloco `:root` com as **CSS Custom Properties** (cores, sombras etc.)
2. Mesmo conjunto de classes:
   - `.topbar`, `.filters-bar`, `.products-grid`, `.product-card`, `.cart-sidebar`, `.toast`, etc.
3. Ajuste fino só nas cores, fundos, sombras e gradientes de cada tema.

---

## 📱 Responsividade

- Grid de produtos com `repeat(auto-fill, minmax(...))`
- `@media (max-width: 768px)`:
  - `layout-main` vira uma coluna
  - Carrinho vira **sidebar overlay**:
    - Classe `body.cart-open` controla exibição da sidebar + overlay
  - Topbar fica em stack (logo + pesquisa + ações se ajustam)

---

## 🔮 Possíveis melhorias futuras

- Favoritar produtos (lista de favoritos em `localStorage`)
- Página/modal de detalhes do produto
- Toasts com tipos diferentes (sucesso, erro, info)
- Paginação ou lazy-loading de produtos
- Suporte a múltiplas moedas (BRL, USD, EUR) com conversão mock

---

## 📄 Licença

Uso livre para estudos, portfólio e projetos pessoais.
