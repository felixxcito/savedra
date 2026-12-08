/* ============================================================
   GESTIÓN DE TIPGRAFÍA
   ============================================================ */

import { appState } from "./state.js";
import { FONT_FAMILIES, FONT_SIZES } from "./config.js";

const ROOT = document.documentElement;

/* ============================================================
   Cargar opciones en selects del DOM
   ============================================================ */
export function populateFontSelect(selectId, currentValue) {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.innerHTML = FONT_FAMILIES.map(
    (f) =>
      `<option value="${escapeHtml(f.value)}" ${f.value === currentValue ? "selected" : ""}>${escapeHtml(f.label)}</option>`
  ).join("");
}

export function populateSizeSelect(selectId, currentValue) {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.innerHTML = FONT_SIZES.map(
    (s) =>
      `<option value="${escapeHtml(s.value)}" ${s.value === currentValue ? "selected" : ""}>${escapeHtml(s.label)}</option>`
  ).join("");
}

/* ============================================================
   Aplicar tipografía a variables CSS
   ============================================================ */
export function applyTypography({ fontFamily, fontSize }) {
  ROOT.style.setProperty("--font-family", fontFamily);
  ROOT.style.setProperty("--font-size-base", fontSize);

  /* Aplicar a la vista previa si existe */
  const preview = document.getElementById("preview-area");
  if (preview) {
    preview.style.fontFamily = fontFamily;
    preview.style.fontSize = fontSize;
  }
}

/* ============================================================
   Inicializar tipografía desde estado
   ============================================================ */
export function initTypography() {
  const { fontFamily, fontSize } = appState.typography;
  applyTypography({ fontFamily, fontSize });

  const fontSelect = document.getElementById("typography-font");
  const sizeSelect = document.getElementById("typography-size");

  if (fontSelect) {
    fontSelect.value = fontFamily;
    fontSelect.addEventListener("change", (e) => {
      appState.setTypography({
        fontFamily: e.target.value,
        fontSize: appState.typography.fontSize,
      });
      applyTypography({ fontFamily: e.target.value, fontSize: appState.typography.fontSize });
    });
  }

  if (sizeSelect) {
    sizeSelect.value = fontSize;
    sizeSelect.addEventListener("change", (e) => {
      appState.setTypography({
        fontFamily: appState.typography.fontFamily,
        fontSize: e.target.value,
      });
      applyTypography({ fontFamily: appState.typography.fontFamily, fontSize: e.target.value });
    });
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}