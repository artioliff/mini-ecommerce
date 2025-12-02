// js/cart.js
const CART_KEY = "mini_ecommerce_cart";

let cartItems = [];
let subscribers = [];

export function initCart() {
  const stored = localStorage.getItem(CART_KEY);
  cartItems = stored ? JSON.parse(stored) : [];
  notify();
}

function persist() {
  localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
}

function notify() {
  const snapshot = getCartSnapshot();
  subscribers.forEach((cb) => cb(snapshot));
}

export function subscribeCart(callback) {
  subscribers.push(callback);
  callback(getCartSnapshot()); // dispara estado inicial
}

export function getCartSnapshot() {
  return {
    items: [...cartItems],
    total: getCartTotal(),
    count: getCartItemCount()
  };
}

export function addToCart(product) {
  const existing = cartItems.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cartItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }
  persist();
  notify();
}

export function increaseQty(id) {
  const item = cartItems.find((i) => i.id === id);
  if (item) {
    item.qty += 1;
    persist();
    notify();
  }
}

export function decreaseQty(id) {
  const item = cartItems.find((i) => i.id === id);
  if (!item) return;

  item.qty -= 1;
  if (item.qty <= 0) {
    cartItems = cartItems.filter((i) => i.id !== id);
  }
  persist();
  notify();
}

export function removeFromCart(id) {
  cartItems = cartItems.filter((i) => i.id !== id);
  persist();
  notify();
}

export function clearCart() {
  cartItems = [];
  persist();
  notify();
}

export function getCartTotal() {
  return cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function getCartItemCount() {
  return cartItems.reduce((sum, item) => sum + item.qty, 0);
}