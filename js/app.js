// js/app.js
import { initTheme } from "./theme.js";
import { loadProducts, getAllProducts, getCategories } from "./products.js";
import {
  initCart,
  subscribeCart,
  addToCart,
  clearCart
} from "./cart.js";
import {
  initUI,
  renderProducts,
  bindAddToCartHandlers,
  bindCartItemHandlers,
  bindFavoriteHandlers,
  renderCart,
  showToast
} from "./ui.js";
import {
  setSearchText,
  setCategory,
  setMaxPrice,
  setOnlyFavorites,
  getFilterState,
  applyFilters
} from "./filters.js";
import {
  initFavorites,
  toggleFavorite,
  isFavorite,
  subscribeFavorites,
  getFavoriteIds
} from "./favorites.js";

document.addEventListener("DOMContentLoaded", async () => {
  try {
    // Tema
    initTheme();

    // UI base
    initUI();

    // Carrinho
    initCart();
    subscribeCart((snapshot) => renderCart(snapshot));
    bindCartItemHandlers();

    // Favoritos
    initFavorites();
    subscribeFavorites(() => {
      refreshFilteredProducts();
    });

    // Botões de carrinho (abrir/fechar)
    setupCartSidebar();

    // Inputs de filtro (busca, preço, favoritos)
    setupFilterInputs();

    // Carregar produtos (preenche products + categories)
    await loadProducts();

    // Criar botões de categoria depois que os produtos existem
    setupCategoryPills();

    // Render inicial
    refreshFilteredProducts();

    // Adicionar ao carrinho
    bindAddToCartHandlers((product) => {
      addToCart(product);
      showToast(`${product.name} adicionado ao carrinho.`);
    });

    // Favoritar
    bindFavoriteHandlers((product) => {
      const jaEraFavorito = isFavorite(product.id);
      toggleFavorite(product.id);

      if (jaEraFavorito) {
        showToast(`${product.name} removido dos favoritos.`);
      } else {
        showToast(`${product.name} adicionado aos favoritos.`);
      }
    });

    // Checkout mock
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        if (confirm("Simular finalização de compra?")) {
          clearCart();
          showToast("Compra finalizada (mock).");
        }
      });
    }
  } catch (error) {
    console.error(error);
    alert("Erro ao inicializar o mini e-commerce.");
  }
});

/* CART SIDEBAR / OVERLAY */

function setupCartSidebar() {
  const cartToggleBtn = document.getElementById("cartToggleBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const overlay = document.getElementById("cartOverlay");

  const open = () => document.body.classList.add("cart-open");
  const close = () => document.body.classList.remove("cart-open");

  cartToggleBtn?.addEventListener("click", open);
  closeCartBtn?.addEventListener("click", close);
  overlay?.addEventListener("click", close);
}

/* FILTROS: busca / preço / favoritos */

function setupFilterInputs() {
  const searchInput = document.getElementById("searchInput");
  const priceRange = document.getElementById("priceRange");
  const priceLabel = document.getElementById("priceRangeLabel");
  const favoritesToggleBtn = document.getElementById("favoritesToggleBtn");

  searchInput?.addEventListener("input", () => {
    setSearchText(searchInput.value);
    refreshFilteredProducts();
  });

  priceRange?.addEventListener("input", () => {
    const max = Number(priceRange.value);
    setMaxPrice(max);
    if (priceLabel) {
      priceLabel.textContent = `Até ${max.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      })}`;
    }
    refreshFilteredProducts();
  });

  if (favoritesToggleBtn) {
    favoritesToggleBtn.addEventListener("click", () => {
      const current = getFilterState().onlyFavorites;
      const next = !current;
      setOnlyFavorites(next);

      favoritesToggleBtn.classList.toggle("is-active", next);
      favoritesToggleBtn.setAttribute("aria-pressed", String(next));

      const iconEl = favoritesToggleBtn.querySelector(".favorite-icon");
      if (iconEl) {
        iconEl.textContent = next ? "♥" : "♡";
      }

      refreshFilteredProducts();
    });
  }
}

/* CATEGORIAS (pills) */

function setupCategoryPills() {
  const container = document.getElementById("categoryPills");
  if (!container) return;

  const categories = getCategories(); // ["Todos", "Notebook", "Acessórios", ...]

  container.innerHTML = "";

  const current = getFilterState().category || "Todos";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn";
    if (cat === current) {
      btn.classList.add("is-active");
    }
    btn.textContent = cat;
    btn.dataset.category = cat;

    btn.addEventListener("click", () => {
      setCategory(cat);

      const allButtons = container.querySelectorAll(".pill-btn");
      allButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      refreshFilteredProducts();
    });

    container.appendChild(btn);
  });
}

/* APLICAÇÃO DE FILTROS */

function refreshFilteredProducts() {
  const allProducts = getAllProducts();
  let filtered = applyFilters(allProducts);

  const { onlyFavorites } = getFilterState();
  if (onlyFavorites) {
    const favIds = new Set(getFavoriteIds());
    filtered = filtered.filter((p) => favIds.has(p.id));
  }

  renderProducts(filtered);
}
