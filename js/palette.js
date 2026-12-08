/* ============================================================
   Módulo de paletas de colores (localStorage)
   ============================================================ */
const PALETTES_KEY = 'acropolis_palettes';
const CURRENT_PALETTE_KEY = 'acropolis_current_palette';

const DEFAULT_COLORS = {
  primary: '#2563eb',
  secondary: '#64748b',
  background: '#ffffff',
  surface: '#f1f5f9',
  text: '#0f172a',
  accent: '#0ea5e9',
  error: '#ef4444',
};

function getPalettes() {
  try {
    return JSON.parse(localStorage.getItem(PALETTES_KEY)) || [];
  } catch {
    return [];
  }
}

function savePalettes(palettes) {
  localStorage.setItem(PALETTES_KEY, JSON.stringify(palettes));
}

function createPalette(name, colors) {
  const palettes = getPalettes();
  const palette = {
    id: Date.now().toString(),
    name,
    colors: { ...DEFAULT_COLORS, ...colors },
    createdAt: new Date().toISOString(),
  };
  palettes.push(palette);
  savePalettes(palettes);
  return palette;
}

function updatePalette(id, updates) {
  const palettes = getPalettes();
  const idx = palettes.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error('Paleta no encontrada');
  palettes[idx] = { ...palettes[idx], ...updates };
  savePalettes(palettes);
  return palettes[idx];
}

function deletePalette(id) {
  const palettes = getPalettes().filter((p) => p.id !== id);
  savePalettes(palettes);
  return palettes;
}

function getPalette(id) {
  return getPalettes().find((p) => p.id === id);
}

function setCurrentPalette(palette) {
  localStorage.setItem(CURRENT_PALETTE_KEY, JSON.stringify(palette));
  applyPalette(palette.colors);
}

function getCurrentPalette() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_PALETTE_KEY));
  } catch {
    return null;
  }
}

function applyPalette(colors) {
  const root = document.documentElement;
  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(`--palette-${key}`, value);
  });
  window.dispatchEvent(new CustomEvent('paletteChanged', { detail: colors }));
}

window.acropolisPalette = {
  getPalettes,
  savePalettes,
  createPalette,
  updatePalette,
  deletePalette,
  getPalette,
  setCurrentPalette,
  getCurrentPalette,
  applyPalette,
  DEFAULT_COLORS,
};