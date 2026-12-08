/* ============================================================
   ESTADO GLOBAL DE LA APLICACIÓN
   Maneja sesión, paleta activa, tipografía, tema y notificaciones.
   Diseñado como capa de mock para conectar fácilmente a un backend real.
   ============================================================ */

const STORAGE_KEYS = {
  SESSION: "webconfig_session",
  PALETTES: "webconfig_palettes",
  CURRENT_PALETTE: "webconfig_current_palette",
  TYPOGRAPHY: "webconfig_typography",
  THEME: "webconfig_theme",
  DALTONISM: "webconfig_daltonism",
};

export class AppState {
  constructor() {
    this.session = null;
    this.palettes = [];
    this.currentPalette = null;
    this.typography = {
      fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
      fontSize: "16px",
    };
    this.theme = "light";
    this.daltonism = "none";
    this.listeners = [];

    this._loadFromStorage();
  }

  /* ===== Persistencia ===== */
  _loadFromStorage() {
    try {
      const s = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (s) this.session = JSON.parse(s);

      const p = localStorage.getItem(STORAGE_KEYS.PALETTES);
      if (p) this.palettes = JSON.parse(p);

      const cp = localStorage.getItem(STORAGE_KEYS.CURRENT_PALETTE);
      if (cp) this.currentPalette = JSON.parse(cp);

      const t = localStorage.getItem(STORAGE_KEYS.TYPOGRAPHY);
      if (t) this.typography = JSON.parse(t);

      const theme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (theme) this.theme = theme;

      const d = localStorage.getItem(STORAGE_KEYS.DALTONISM);
      if (d) this.daltonism = d;
    } catch (e) {
      console.warn("Error cargando estado desde localStorage:", e);
    }
  }

  _save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("Error guardando en localStorage:", e);
    }
  }

  _notify() {
    this.listeners.forEach((fn) => fn());
  }

  subscribe(fn) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== fn);
    };
  }

  /* ===== Sesión / Auth ===== */
  setSession(user) {
    this.session = user;
    this._save(STORAGE_KEYS.SESSION, user);
    this._notify();
  }

  clearSession() {
    this.session = null;
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    this._notify();
  }

  isAuthenticated() {
    return !!this.session;
  }

  isProfesor() {
    return this.session && this.session.role === "profesor";
  }

  /* ===== Paletas ===== */
  setPalettes(palettes) {
    this.palettes = palettes;
    this._save(STORAGE_KEYS.PALETTES, palettes);
    this._notify();
  }

  addPalette(palette) {
    this.palettes.push(palette);
    this._save(STORAGE_KEYS.PALETTES, this.palettes);
    this._notify();
  }

  updatePalette(id, updates) {
    const idx = this.palettes.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Paleta no encontrada");
    this.palettes[idx] = { ...this.palettes[idx], ...updates };
    this._save(STORAGE_KEYS.PALETTES, this.palettes);
    this._notify();
    return this.palettes[idx];
  }

  deletePalette(id) {
    this.palettes = this.palettes.filter((p) => p.id !== id);
    this._save(STORAGE_KEYS.PALETTES, this.palettes);
    this._notify();
  }

  getPalette(id) {
    return this.palettes.find((p) => p.id === id);
  }

  setCurrentPalette(palette) {
    this.currentPalette = palette;
    this._save(STORAGE_KEYS.CURRENT_PALETTE, palette);
    this._notify();
  }

  /* ===== Tipografía ===== */
  setTypography(typography) {
    this.typography = typography;
    this._save(STORAGE_KEYS.TYPOGRAPHY, typography);
    this._notify();
  }

  /* ===== Tema ===== */
  setTheme(theme) {
    this.theme = theme;
    this._save(STORAGE_KEYS.THEME, theme);
    this._notify();
  }

  /* ===== Daltonismo ===== */
  setDaltonism(type) {
    this.daltonism = type;
    this._save(STORAGE_KEYS.DALTONISM, type);
    this._notify();
  }
}

export const appState = new AppState();