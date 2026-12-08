/* ============================================================
   MAIN - Inicialización y orquestador de la aplicación
   Configurador Web - Programación III (PRO04405)
   ============================================================ */

import { appState } from "./state.js";
import { initRouter, navigateTo } from "./router.js";
import { initTheme, setupThemeToggle } from "./theme.js";
import { initTypography } from "./typography.js";
import { seedDemoUsers } from "./auth.js";
import { initDaltonism } from "./daltonism.js";
import { initPreviewSync, initPreviewThemeToggle, restorePreviewState } from "./preview.js";
import { handlePaletteForm, renderPalettes } from "./palette.js";
import { renderHome } from "./home.js";

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Semilla de usuarios de demostración */
  seedDemoUsers();

  /* 2. Inicializar tema y variables CSS */
  initTheme();

  /* 3. Inicializar router SPA */
  initRouter((viewId) => {
    /* Cuando cambiamos de vista, renderizamos lo necesario */
    if (viewId === "view-home") {
      renderHome();
    }
    if (viewId === "view-palette") {
      renderPalettes("palette-list");
      restorePreviewState();
    }
  });

  /* 4. Setup toggle de tema global (navbar) */
  setupThemeToggle("theme-toggle", "theme-icon");

  /* 5. Setup toggle de tema en vista previa */
  initPreviewThemeToggle("preview-theme-toggle");

  /* 6. Sincronización en tiempo real de la vista previa */
  initPreviewSync("palette-form");

  /* 7. Manejo del formulario de paletas */
  handlePaletteForm("palette-form", () => {
    renderPalettes("palette-list");
  });

  /* 8. Inicializar tipografía */
  initTypography();

  /* 9. Inicializar daltonismo */
  initDaltonism("daltonism-select", "daltonism-indicator", "preview-area");

  /* 10. Render inicial del home si estamos en esa vista */
  if (getCurrentView && getCurrentView() === "view-home") {
    renderHome();
  }

  /* 11. Render paletas iniciales si estamos en esa vista */
  if (getCurrentView && getCurrentView() === "view-palette") {
    renderPalettes("palette-list");
    restorePreviewState();
  }

  /* 12. Sincronizar estado de auth en el navbar */
  updateAuthUI();

  /* 13. Escuchar cambios de sesión para actualizar UI */
  appState.subscribe(() => {
    updateAuthUI();
  });
});

/* ============================================================
   Actualizar UI de autenticación en el navbar
   ============================================================ */
function updateAuthUI() {
  const authLinks = document.getElementById("auth-links");
  const userInfo = document.getElementById("user-info");

  if (!authLinks || !userInfo) return;

  if (appState.session) {
    authLinks.classList.add("hidden");
    userInfo.classList.remove("hidden");
    const roleBadge = appState.session.rol === "profesor" ? "Profesor" : "Estudiante";
    userInfo.innerHTML = `
      <span>Hola, <strong>${escapeHtml(appState.session.nombre)}</strong></span>
      <span class="user-badge">${roleBadge}</span>
      <button class="btn btn-sm btn-outline" id="logout-btn">Cerrar sesión</button>
    `;

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        import("./auth.js").then(({ logout }) => {
          logout();
          navigateTo("view-home");
        });
      });
    }
  } else {
    authLinks.classList.remove("hidden");
    userInfo.classList.add("hidden");
  }
}

/* ============================================================
   Manejo de formularios de auth (login / registro)
   ============================================================ */
document.addEventListener("submit", (e) => {
  /* Login */
  if (e.target.id === "login-form") {
    e.preventDefault();
    const correo = document.getElementById("login-correo").value;
    const contrasena = document.getElementById("login-contrasena").value;
    const alertEl = document.getElementById("login-alert");

    import("./auth.js").then(async ({ login }) => {
      try {
        await login({ correo, contrasena });
        alertEl.classList.add("hidden");
        navigateTo("view-home");
      } catch (err) {
        alertEl.textContent = err.message;
        alertEl.classList.remove("hidden");
      }
    });
  }

  /* Registro */
  if (e.target.id === "register-form") {
    e.preventDefault();
    const nombre = document.getElementById("reg-nombre").value;
    const correo = document.getElementById("reg-correo").value;
    const contrasena = document.getElementById("reg-contrasena").value;
    const rol = document.getElementById("reg-rol").value;
    const alertEl = document.getElementById("register-alert");

    import("./auth.js").then(async ({ register }) => {
      try {
        await register({ nombre, correo, contrasena, rol });
        alertEl.classList.add("hidden");
        alert("Registro exitoso. Ahora puedes iniciar sesión.");
        navigateTo("view-login");
      } catch (err) {
        alertEl.textContent = err.message;
        alertEl.classList.remove("hidden");
      }
    });
  }
});

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}