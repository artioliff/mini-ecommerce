// js/filters.js

const filterState = {
  searchText: "",
  category: "Todos",
  maxPrice: Infinity,
  onlyFavorites: false
};

export function setSearchText(text) {
  filterState.searchText = text.toLowerCase();
}

export function setCategory(category) {
  filterState.category = category;
}

export function setMaxPrice(maxPrice) {
  filterState.maxPrice = maxPrice || Infinity;
}

export function setOnlyFavorites(flag) {
  filterState.onlyFavorites = Boolean(flag);
}

export function getFilterState() {
  return { ...filterState };
}

export function applyFilters(products) {
  const { searchText, category, maxPrice } = filterState;

  return products.filter((p) => {
    const matchesCategory =
      category === "Todos" ? true : p.category === category;

    const matchesSearch = p.name.toLowerCase().includes(searchText);

    const matchesPrice = p.price <= maxPrice;

    return matchesCategory && matchesSearch && matchesPrice;
  });
}