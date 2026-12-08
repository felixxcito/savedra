/* ============================================================
   VISTA PREVIA EN TIEMPO REAL
   Sincroniza cambios de paleta, tipografía, tema y daltonismo
   con el área de vista previa.
   ============================================================ */

import { appState } from "./state.js";
import { getFormColors, setFormColors } from "./palette.js";
import { applyDaltonismFilter } from "./daltonism.js";

let debounceTimer = null;

/* ============================================================
   Sincronizar inputs de color con la vista previa
   ============================================================ */
export function initPreviewSync(containerId = "palette-form") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const inputs = container.querySelectorAll("input[type='color'], input[type='text'], select");
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const colors = getFormColors();
        applyLivePreview(colors);
      }, 50);
    });
  });
}

/* ============================================================
   Aplicar cambios en vivo a la vista previa
   ============================================================ */
function applyLivePreview(colors) {
  const preview = document.getElementById("preview-area");
  if (!preview) return;

  const root = document.documentElement;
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
    if (colors[key]) root.style.setProperty(cssVar, colors[key]);
  });

  const nameInput = document.getElementById("palette-name");
  const title = document.querySelector(".preview-header h2");
  if (title && nameInput) {
    title.textContent = nameInput.value.trim() || "Mi Página Web";
  }

  window.dispatchEvent(new CustomEvent("paletteChanged", { detail: colors }));
}

/* ============================================================
   Sincronizar tema claro/oscuro de la vista previa
   ============================================================ */
export function initPreviewThemeToggle(btnId) {
  const btn = document.getElementById(btnId);
  const preview = document.getElementById("preview-area");
  if (!btn || !preview) return;

  let previewDark = false;

  btn.addEventListener("click", () => {
    previewDark = !previewDark;
    if (previewDark) {
      preview.setAttribute("data-theme", "dark");
      btn.textContent = "🌙 Oscuro";
    } else {
      preview.removeAttribute("data-theme");
      btn.textContent = "☀️ Claro";
    }
  });
}

/* ============================================================
   Restaurar estado de vista previa desde appState
   ============================================================ */
export function restorePreviewState() {
  const preview = document.getElementById("preview-area");
  if (!preview) return;

  if (appState.theme === "dark") {
    preview.setAttribute("data-theme", "dark");
    const btn = document.getElementById("preview-theme-toggle");
    if (btn) btn.textContent = "🌙 Oscuro";
  }

  if (appState.daltonism !== "none") {
    applyDaltonismFilter("preview-area", appState.daltonism);
    const select = document.getElementById("daltonism-select");
    if (select) select.value = appState.daltonism;
  }

  if (appState.currentPalette) {
    setFormColors(appState.currentPalette.colors);
    const root = document.documentElement;
    Object.entries(appState.currentPalette.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    const nameInput = document.getElementById("palette-name");
    if (nameInput) nameInput.value = appState.currentPalette.name;
  }

  const { fontFamily, fontSize } = appState.typography;
  preview.style.fontFamily = fontFamily;
  preview.style.fontSize = fontSize;
}