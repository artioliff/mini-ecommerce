// js/ui.js
import {
  increaseQty,
  decreaseQty,
  removeFromCart
} from "./cart.js";
import { getProductById } from "./products.js";
import { isFavorite } from "./favorites.js";

let productsGridEl;
let cartItemsEl;
let cartTotalEl;
let cartCountBadgeEl;
let emptyStateEl;
let toastContainerEl;

export function initUI() {
  productsGridEl = document.getElementById("productsGrid");
  cartItemsEl = document.getElementById("cartItemsContainer");
  cartTotalEl = document.getElementById("cartTotal");
  cartCountBadgeEl = document.getElementById("cartCountBadge");
  emptyStateEl = document.getElementById("emptyState");
  toastContainerEl = document.getElementById("toastContainer");
}

/* ============================
   Produtos + Favoritos
=============================== */

export function renderProducts(products) {
  if (!productsGridEl) return;

  productsGridEl.innerHTML = "";

  if (!products || products.length === 0) {
    emptyStateEl?.classList.remove("hidden");
    return;
  }

  emptyStateEl?.classList.add("hidden");

  const fragment = document.createDocumentFragment();

  products.forEach((product) => {

    // ✅ Ajuste obrigatório
    const isFav = isFavorite(product.id);

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-card-header">
        <div class="product-category">${product.category}</div>

        <button
          class="icon-btn favorite-toggle-btn ${isFav ? "is-favorite" : ""}"
          data-favorite-id="${product.id}"
          aria-label="Favorito"
          aria-pressed="${isFav ? "true" : "false"}"
        >
          <span class="favorite-icon">${isFav ? "♥" : "♡"}</span>
        </button>
      </div>

      <img
        src="${product.image}"
        alt="${product.name}"
        class="product-thumb"
      />

      <div class="product-name">${product.name}</div>

      <div class="product-price-row">
        <span class="product-price">${formatCurrency(product.price)}</span>
        <button
          class="btn-primary add-to-cart-btn"
          data-product-id="${product.id}"
        >
          + Carrinho
        </button>
      </div>
    `;

    fragment.appendChild(card);
  });

  productsGridEl.appendChild(fragment);
}

/* Adicionar ao carrinho */
export function bindAddToCartHandlers(onAddToCart) {
  if (!productsGridEl) return;

  productsGridEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const btn = target.closest(".add-to-cart-btn");
    if (!btn) return;

    const productId = btn.getAttribute("data-product-id");
    if (!productId) return;

    const product = getProductById(productId);
    if (!product) return;

    onAddToCart(product);
  });
}

/* ============================
   Carrinho
=============================== */

export function renderCart(cartSnapshot) {
  if (!cartItemsEl || !cartTotalEl || !cartCountBadgeEl) return;

  const { items, total, count } = cartSnapshot;

  cartItemsEl.innerHTML = "";

  if (items.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-state">
        <h2>Carrinho vazio</h2>
        <p>Adicione produtos para começar.</p>
      </div>
    `;
  } else {
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img
          src="${item.image}"
          alt="${item.name}"
          class="cart-item-thumb"
        />
        <div class="cart-item-main">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatCurrency(item.price)}</div>
        </div>
        <div class="cart-item-controls">
          <button
            class="qty-btn"
            data-action="decrease"
            data-id="${item.id}"
          >-</button>
          <span class="cart-item-qty">${item.qty}</span>
          <button
            class="qty-btn"
            data-action="increase"
            data-id="${item.id}"
          >+</button>
          <button
            class="icon-btn"
            data-action="remove"
            data-id="${item.id}"
            title="Remover"
          >🗑</button>
        </div>
      `;
      fragment.appendChild(row);
    });

    cartItemsEl.appendChild(fragment);
  }

  cartTotalEl.textContent = formatCurrency(total);
  cartCountBadgeEl.textContent = String(count);
}

export function bindCartItemHandlers() {
  if (!cartItemsEl) return;

  cartItemsEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const action = target.getAttribute("data-action");
    const id = target.getAttribute("data-id");
    if (!action || !id) return;

    if (action === "increase") {
      increaseQty(id);
    } else if (action === "decrease") {
      decreaseQty(id);
    } else if (action === "remove") {
      removeFromCart(id);
    }
  });
}

/* ============================
   Toasts
=============================== */

export function showToast(message) {
  if (!toastContainerEl) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span class="toast-icon">✅</span>
    <span class="toast-message">${message}</span>
  `;

  toastContainerEl.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "toast-out 0.2s ease-out forwards";
    setTimeout(() => {
      toast.remove();
    }, 220);
  }, 2200);
}

/* ============================
   Favoritos
=============================== */

export function bindFavoriteHandlers(onToggleFavorite) {
  if (!productsGridEl) return;

  productsGridEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const btn = target.closest(".favorite-toggle-btn");
    if (!btn) return;

    const id = btn.getAttribute("data-favorite-id");
    if (!id) return;

    const product = getProductById(id);
    if (!product) return;

    onToggleFavorite(product);
  });
}

/* Helpers */

export function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}