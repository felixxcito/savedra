/* ============================================================
   ROUTER - Navegación SPA entre vistas
   ============================================================ */

const VIEWS = {
  "view-home": "home",
  "view-login": "login",
  "view-register": "register",
  "view-palette": "palette",
};

let currentViewId = null;

/* ============================================================
   Mostrar una vista por su ID
   ============================================================ */
export function showView(viewId) {
  const views = document.querySelectorAll(".view");
  views.forEach((v) => v.classList.add("hidden"));

  const target = document.getElementById(viewId);
  if (target) {
    target.classList.remove("hidden");
    currentViewId = viewId;
    window.location.hash = viewId;
  }

  /* Actualizar estado activo en enlaces del navbar */
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.view === viewId);
  });
}

/* ============================================================
   Obtener vista actual
   ============================================================ */
export function getCurrentView() {
  return currentViewId;
}

/* ============================================================
   Inicializar router basado en hash
   ============================================================ */
export function initRouter(onHashChange) {
  const handleHash = () => {
    const hash = window.location.hash.replace("#", "");
    const viewId = hash || "view-home";
    showView(viewId);
    if (onHashChange) onHashChange(viewId);
  };

  window.addEventListener("hashchange", handleHash);

  /* Primera carga */
  const initial = window.location.hash.replace("#", "") || "view-home";
  showView(initial);
}

/* ============================================================
   Navegar programáticamente
   ============================================================ */
export function navigateTo(viewId) {
  if (VIEWS[viewId] || document.getElementById(viewId)) {
    showView(viewId);
  }
}