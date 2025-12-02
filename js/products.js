// js/products.js
let products = [];
let categories = new Set();

export async function loadProducts() {
  if (products.length > 0) return products;

  const response = await fetch("data/products.json");
  if (!response.ok) {
    throw new Error("Erro ao carregar products.json");
  }

  const data = await response.json();
  products = data;

  categories = new Set(data.map((p) => p.category));
  return products;
}

export function getAllProducts() {
  return [...products];
}

export function getCategories() {
  return ["Todos", ...Array.from(categories)];
}

export function getProductById(id) {
  return products.find((p) => p.id === id) || null;
}