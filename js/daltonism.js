/* ============================================================
   Módulo de test de daltonismo
   ============================================================ */
const DALTONISM_KEY = 'acropolis_daltonism';
const TYPES = ['none', 'protanopia', 'deuteranopia', 'tritanopia', 'achromatopsia'];

function getDaltonism() {
  try {
    return localStorage.getItem(DALTONISM_KEY) || 'none';
  } catch {
    return 'none';
  }
}

function setDaltonism(type) {
  if (!TYPES.includes(type)) type = 'none';
  localStorage.setItem(DALTONISM_KEY, type);
  applyDaltonismFilter(type);
}

function applyDaltonismFilter(type) {
  const preview = document.getElementById('preview-area');
  if (!preview) return;

  preview.style.filter = 'none';

  const filters = {
    protanopia: 'url(#protanopia)',
    deuteranopia: 'url(#deuteranopia)',
    tritanopia: 'url(#tritanopia)',
    achromatopsia: 'url(#achromatopsia)',
  };

  if (type !== 'none' && filters[type]) {
    preview.style.filter = filters[type];
  }

  const indicator = document.getElementById('daltonism-indicator');
  if (indicator) {
    if (type === 'none') {
      indicator.textContent = 'Sin simulación';
      indicator.className = 'daltonism-indicator text-success';
    } else {
      indicator.textContent = `Simulación activa: ${type}`;
      indicator.className = 'daltonism-indicator text-warning';
    }
  }
}

/* Ratio de contraste aproximado WCAG */
function getLuminance(hex) {
  const c = hex.match(/\d+/g).map(Number);
  const s = c.map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}

function checkContrast(color1, color2) {
  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);
  return ((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2);
}

window.acropolisDaltonism = {
  getDaltonism,
  setDaltonism,
  applyDaltonismFilter,
  TYPES,
  checkContrast,
  getLuminance,
};