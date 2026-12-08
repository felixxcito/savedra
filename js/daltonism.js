/* ============================================================
   TEST DE DALTONISMO Y CONTRASTE (WCAG)
   ============================================================ */

import { appState } from "./state.js";
import { DALTONISM_TYPES } from "./config.js";

const SVG_FILTERS_ID = "daltonism-svg-filters";

/* ============================================================
   Inyectar filtros SVG de simulación de daltonismo
   ============================================================ */
export function injectFilters() {
  if (document.getElementById(SVG_FILTERS_ID)) return;

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("hidden", "true");
  svg.setAttribute("id", SVG_FILTERS_ID);

  svg.innerHTML = `
    <filter id="daltonism-protanopia">
      <feColorMatrix type="matrix" values="
        0.567 0.433 0 0 0
        0.558 0.442 0 0 0
        0 0.242 0.758 0 0
        0 0 0 1 0
      "/>
    </filter>
    <filter id="daltonism-deuteranopia">
      <feColorMatrix type="matrix" values="
        0.625 0.375 0 0 0
        0.700 0.300 0 0 0
        0 0.300 0.700 0 0
        0 0 0 1 0
      "/>
    </filter>
    <filter id="daltonism-tritanopia">
      <feColorMatrix type="matrix" values="
        0.950 0.050 0 0 0
        0 0.433 0.567 0 0
        0 0.475 0.525 0 0
        0 0 0 1 0
      "/>
    </filter>
    <filter id="daltonism-achromatopsia">
      <feColorMatrix type="matrix" values="
        0.333 0.333 0.333 0 0
        0.333 0.333 0.333 0 0
        0.333 0.333 0.333 0 0
        0 0 0 1 0
      "/>
    </filter>
  `;

  document.body.insertAdjacentElement("afterbegin", svg);
}

/* ============================================================
   Aplicar filtro de daltonismo a un elemento
   ============================================================ */
export function applyDaltonismFilter(elementId, type) {
  const element = document.getElementById(elementId);
  if (!element) return;

  if (type === "none") {
    element.style.filter = "none";
  } else {
    element.style.filter = `url(#daltonism-${type})`;
  }

  /* Actualizar indicador si existe */
  const indicator = document.getElementById("daltonism-indicator");
  if (indicator) {
    const typeLabel = DALTONISM_TYPES.find((t) => t.value === type);
    indicator.textContent = typeLabel ? typeLabel.label : type;
    indicator.className = `daltonism-indicator ${type === "none" ? "text-success" : "text-warning"}`;
  }
}

/* ============================================================
   Chequeo de contraste WCAG (ratio aproximado)
   ============================================================ */
function getLuminance(hex) {
  const c = hex.match(/\d+/g).map(Number);
  if (!c || c.length < 3) return 0;
  const s = c.map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}

export function checkContrast(color1, color2) {
  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);
  const ratio = ((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2);
  return { ratio, passes: parseFloat(ratio) >= 4.5 };
}

/* ============================================================
   Renderizar información de contraste en el DOM
   ============================================================ */
export function renderContrastInfo(colors, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const primaryVsText = checkContrast(colors.primary, colors.text);
  const accentVsBg = checkContrast(colors.accent, colors.background);
  const errorVsBg = checkContrast(colors.error, colors.background);

  const status = (r) => (r.passes ? "✅ Pasa" : "⚠️ Advertencia");
  const cls = (r) => (r.passes ? "text-success" : "text-warning");

  container.innerHTML = `
    <div class="contraste">
      <p><strong>Contraste Primario vs Texto:</strong> <span class="${cls(primaryVsText)}">${primaryVsText.ratio}:1</span> ${status(primaryVsText)}</p>
      <p><strong>Contraste Acento vs Fondo:</strong> <span class="${cls(accentVsBg)}">${accentVsBg.ratio}:1</span> ${status(accentVsBg)}</p>
      <p><strong>Contraste Error vs Fondo:</strong> <span class="${cls(errorVsBg)}">${errorVsBg.ratio}:1</span> ${status(errorVsBg)}</p>
    </div>
  `;
}

/* ============================================================
   Inicializar select de daltonismo
   ============================================================ */
export function initDaltonism(selectId, indicatorId, previewId) {
  injectFilters();

  const select = document.getElementById(selectId);
  if (!select) return;

  select.innerHTML = DALTONISM_TYPES.map(
    (t) => `<option value="${t.value}" ${t.value === appState.daltonism ? "selected" : ""}>${t.label}</option>`
  ).join("");

  /* Aplicar estado guardado */
  if (appState.daltonism !== "none") {
    applyDaltonismFilter(previewId, appState.daltonism);
  }

  select.addEventListener("change", (e) => {
    appState.setDaltonism(e.target.value);
    applyDaltonismFilter(previewId, e.target.value);
  });
}