// js/theme.js
const THEME_KEY = "mini_ecommerce_theme";

const THEME_MAP = {
  dark: "css/styles-dark.css",
  light: "css/styles-light.css",
  creative: "css/styles-creative.css"
};

export function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(saved);
  setupThemeButtons(saved);
}

export function applyTheme(theme) {
  const href = THEME_MAP[theme] || THEME_MAP.dark;
  const link = document.getElementById("themeStylesheet");
  if (link) {
    link.setAttribute("href", href);
  }
  localStorage.setItem(THEME_KEY, theme);
}

function setupThemeButtons(activeTheme) {
  const buttons = document.querySelectorAll(".theme-btn");
  buttons.forEach((btn) => {
    const theme = btn.dataset.theme;
    if (theme === activeTheme) {
      btn.classList.add("is-active");
    } else {
      btn.classList.remove("is-active");
    }

    btn.addEventListener("click", () => {
      if (theme) {
        applyTheme(theme);
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      }
    });
  });
}