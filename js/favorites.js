// js/favorites.js

const FAVORITES_KEY = "mini_ecommerce_favorites";

let favoriteIds = new Set();
let subscribers = [];

export function initFavorites() {
  const stored = localStorage.getItem(FAVORITES_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        favoriteIds = new Set(parsed);
      }
    } catch {
      favoriteIds = new Set();
    }
  }
  notify();
}

function persist() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favoriteIds]));
}

function notify() {
  const snapshot = getFavoriteIds();
  subscribers.forEach((cb) => cb(snapshot));
}

export function subscribeFavorites(callback) {
  subscribers.push(callback);
  callback(getFavoriteIds()); // estado inicial
}

export function toggleFavorite(id) {
  if (favoriteIds.has(id)) {
    favoriteIds.delete(id);
  } else {
    favoriteIds.add(id);
  }
  persist();
  notify();
}

export function isFavorite(id) {
  return favoriteIds.has(id);
}

export function getFavoriteIds() {
  return [...favoriteIds];
}