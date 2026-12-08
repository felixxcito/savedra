/* ============================================================
   TEMA CLARO / OSCURO + VARIABLES CSS DINÁMICAS
   ============================================================ */

import { appState } from "./state.js";
import { DEFAULT_PALETTE } from "./config.js";

const THEME_SELECTOR = '[data-theme]';
const ROOT = document.documentElement;

/* Mapeo de colores de paleta a variables CSS */
export function applyPaletteColors(colors) {
  const mappings = {
    primary: "--color-primary",
    secondary: "--color-secondary",
    accent: "--color-accent",
    background: "--color-bg",
    surface: "--color-surface",
    text: "--color-text",
    textSecondary: "--color-text-secondary",
    border: "--color-border",
    error: "--color-error",
    success: "--color-success",
    warning: "--color-warning",
    info: "--color-info",
  };

  Object.entries(mappings).forEach(([key, cssVar]) => {
    if (colors[key] !== undefined) {
      ROOT.style.setProperty(cssVar, colors[key]);
    }
  });

  /* Colores derivados */
  if (colors.primary) {
    ROOT.style.setProperty("--color-primary-hover", adjustColor(colors.primary, -15));
  }
}

/* Ajuste simple de brillo de color hex */
function adjustColor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, Math.max(0, ((num >> 16) & 0x0000ff) + amt));
  const G = Math.min(255, Math.max(0, ((num >> 8) & 0x0000ff) + amt));
  const B = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
  return `#${((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1)}`;
}

export function setTheme(theme) {
  appState.setTheme(theme);
  ROOT.setAttribute("data-theme", theme);
}

export function toggleTheme() {
  const next = appState.theme === "light" ? "dark" : "light";
  setTheme(next);
}

export function initTheme() {
  setTheme(appState.theme);
  applyPaletteColors(
    appState.currentPalette ? appState.currentPalette.colors : DEFAULT_PALETTE.colors
  );
}

/* Botón de toggle en UI */
export function setupThemeToggle(buttonId, iconId) {
  const btn = document.getElementById(buttonId);
  const icon = document.getElementById(iconId);
  if (!btn || !icon) return;

  btn.addEventListener("click", () => {
    toggleTheme();
    icon.textContent = appState.theme === "light" ? "☀️" : "🌙";
  });

  /* Actualizar icono inicial */
  icon.textContent = appState.theme === "light" ? "☀️" : "🌙";
}