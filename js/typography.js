/* ============================================================
   Módulo de tipografía
   ============================================================ */
const TYPO_KEY = 'acropolis_typography';
const FONTS = [
  'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  'Georgia, serif',
  '"Courier New", monospace',
  'Verdana, sans-serif',
];

function getTypography() {
  try {
    return JSON.parse(localStorage.getItem(TYPO_KEY)) || {
      fontFamily: FONTS[0],
      fontSize: '1rem',
    };
  } catch {
    return { fontFamily: FONTS[0], fontSize: '1rem' };
  }
}

function setTypography({ fontFamily, fontSize }) {
  const ty = { fontFamily, fontSize };
  localStorage.setItem(TYPO_KEY, JSON.stringify(ty));
  applyTypography(ty);
}

function applyTypography({ fontFamily, fontSize }) {
  const preview = document.getElementById('preview-area');
  if (preview) {
    preview.style.fontFamily = fontFamily;
    preview.style.fontSize = fontSize;
  }
  document.documentElement.style.setProperty('--font-sans', fontFamily);
  document.documentElement.style.setProperty('--font-size-base', fontSize);
}

window.acropolisTypography = {
  getTypography,
  setTypography,
  applyTypography,
  FONTS,
};