/* ============================================================
   CONFIGURADOR DE PALETAS - CRUD y gestión
   ============================================================ */

import { appState } from "./state.js";
import { DEFAULT_PALETTE } from "./config.js";
import { applyPaletteColors } from "./theme.js";

const COLOR_INPUTS = {
  primary: null,
  secondary: null,
  accent: null,
  background: null,
  surface: null,
  text: null,
  textSecondary: null,
  border: null,
  error: null,
  success: null,
  warning: null,
  info: null,
};

/* ============================================================
   CRUD de paletas
   ============================================================ */

export function getPalettes() {
  return appState.palettes;
}

export function createPalette(name, colors) {
  const palette = {
    id: Date.now().toString(),
    name,
    colors: { ...DEFAULT_PALETTE.colors, ...colors },
    createdAt: new Date().toISOString(),
  };
  appState.addPalette(palette);
  return palette;
}

export function updatePalette(id, updates) {
  return appState.updatePalette(id, updates);
}

export function deletePalette(id) {
  appState.deletePalette(id);
}

export function getPalette(id) {
  return appState.getPalette(id);
}

export function setCurrentPalette(palette) {
  appState.setCurrentPalette(palette);
  applyPalette(palette.colors);
}

export function getCurrentPalette() {
  return appState.currentPalette;
}

/* ============================================================
   Aplicar paleta a variables CSS + evento
   ============================================================ */
export function applyPalette(colors) {
  applyPaletteColors(colors);
  window.dispatchEvent(new CustomEvent("paletteChanged", { detail: colors }));
}

/* ============================================================
   Referencias a inputs de color del DOM
   ============================================================ */
export function bindColorInputs(elements) {
  Object.assign(COLOR_INPUTS, elements);
}

export function getFormColors() {
  const colors = {};
  Object.entries(COLOR_INPUTS).forEach(([key, input]) => {
    if (input) colors[key] = input.value;
  });
  return colors;
}

export function setFormColors(colors) {
  Object.entries(colors).forEach(([key, value]) => {
    if (COLOR_INPUTS[key] && value) {
      COLOR_INPUTS[key].value = value;
    }
  });
}

/* ============================================================
   Renderizado de lista de paletas (inyección de HTML)
   ============================================================ */
export function renderPalettes(containerId, onUse, onEdit, onDelete) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const palettes = getPalettes();

  if (palettes.length === 0) {
    container.innerHTML = `
      <div class="no-palettes">
        <p>No tienes paletas guardadas aún.</p>
        <p class="form-text">Crea tu primera paleta usando el formulario de la izquierda.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = palettes
    .map(
      (p) => `
      <div class="palette-item">
        <div>
          <div class="palette-swatch" style="background:${p.colors.primary}"></div>
        </div>
        <div class="palette-info">
          <div class="palette-name" title="${escapeHtml(p.name)}">${escapeHtml(p.name)}</div>
          <div class="palette-meta">${new Date(p.createdAt).toLocaleDateString("es-VE", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}</div>
        </div>
        <div class="palette-actions-group">
          <button class="btn btn-sm btn-outline" onclick="window.appPaletteUse('${p.id}')">Usar</button>
          <button class="btn btn-sm btn-outline" onclick="window.appPaletteEdit('${p.id}')">Editar</button>
          <button class="btn btn-sm btn-danger" onclick="window.appPaletteDelete('${p.id}')">Eliminar</button>
        </div>
      </div>
    `
    )
    .join("");

  /* Exponer funciones globales para los botones inline */
  window.appPaletteUse = (id) => {
    const p = getPalette(id);
    if (!p) return;
    setFormColors(p.colors);
    applyPalette(p.colors);
    document.getElementById("palette-name").value = p.name;
    window.appEditingId = p.id;
    setCurrentPalette(p);
  };

  window.appPaletteEdit = (id) => {
    const p = getPalette(id);
    if (!p) return;
    document.getElementById("palette-name").value = p.name;
    setFormColors(p.colors);
    window.appEditingId = p.id;
  };

  window.appPaletteDelete = async (id) => {
    if (!confirm("¿Estás seguro de eliminar esta paleta?")) return;
    deletePalette(id);
    renderPalettes(containerId, onUse, onEdit, onDelete);
  };
}

/* ============================================================
   Manejo del formulario de crear/editar paleta
   ============================================================ */
export function handlePaletteForm(formId, onSave) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("palette-name");
    const name = nameInput ? nameInput.value.trim() : "";

    if (!name) {
      alert("Ingresa un nombre para la paleta");
      return;
    }

    const colors = getFormColors();
    const editingId = window.appEditingId || null;

    try {
      if (editingId) {
        updatePalette(editingId, { name, colors });
        window.appEditingId = null;
      } else {
        createPalette(name, colors);
      }

      if (nameInput) nameInput.value = "";
      onSave && onSave();
      renderPalettes("palette-list");
      alert("Paleta guardada correctamente");
    } catch (err) {
      alert(err.message);
    }
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}