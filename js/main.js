/* ============================================================
   Módulo principal - Router, tema, navegación y orquestador
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* --- Inyectar filtros SVG de simulación de daltonismo --- */
  const svgFilters = `
    <svg width="0" height="0" hidden>
      <filter id="protanopia">
        <feColorMatrix type="matrix" values="0.567,0.433,0,0,0  0.558,0.442,0,0,0  0,0.242,0.758,0,0  0,0,0,1,0"/>
      </filter>
      <filter id="deuteranopia">
        <feColorMatrix type="matrix" values="0.625,0.375,0,0,0  0.7,0.3,0,0,0  0,0.3,0.7,0,0  0,0,0,1,0"/>
      </filter>
      <filter id="tritanopia">
        <feColorMatrix type="matrix" values="0.95,0.05,0,0,0  0,0.433,0.567,0,0  0,0.475,0.525,0,0  0,0,0,1,0"/>
      </filter>
      <filter id="achromatopsia">
        <feColorMatrix type="matrix" values="0.333,0.333,0.333,0,0  0.333,0.333,0.333,0,0  0.333,0.333,0.333,0,0  0,0,0,1,0"/>
      </filter>
    </svg>
  `;
  document.body.insertAdjacentHTML('afterbegin', svgFilters);

  /* --- Referencias del DOM --- */
  const navLinks = document.querySelectorAll('.nav-link');
  const views = document.querySelectorAll('.view');
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const userInfo = document.getElementById('user-info');
  const authLinks = document.getElementById('auth-links');
  const logoutBtn = document.getElementById('logout-btn');

  /* --- Cambiar vista --- */
  function showView(id) {
    views.forEach((v) => v.classList.add('hidden'));
    const target = document.getElementById(id);
    if (target) target.classList.remove('hidden');
    window.location.hash = id;
    navLinks.forEach(
      (l) => l.classList.toggle('active', l.dataset.view === id)
    );
  }

  /* --- Actualizar UI de autenticación --- */
  function updateAuthUI() {
    const session = acropolisAuth.getSession();
    if (session) {
      authLinks.classList.add('hidden');
      userInfo.classList.remove('hidden');
      userInfo.innerHTML = `<span>Hola, <strong>${session.username}</strong> (${session.role})</span>`;
    } else {
      authLinks.classList.remove('hidden');
      userInfo.classList.add('hidden');
    }
  }

  /* --- Navegación por enlaces --- */
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showView(link.dataset.view);
    });
  });

  /* --- Alternar tema claro/oscuro --- */
  themeToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeIcon.textContent = isDark ? '🌙' : '☀️';
  });

  /* --- Cerrar sesión --- */
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    acropolisAuth.logout();
    updateAuthUI();
    showView('view-home');
  });

  /* --- Router inicial basado en hash --- */
  const hash = window.location.hash.replace('#', '') || 'view-home';
  showView(hash);

  /* --- Inicializar módulos --- */
  acropolisHome.renderHome();

  const currentPalette = acropolisPalette.getCurrentPalette();
  if (currentPalette) {
    acropolisPalette.applyPalette(currentPalette.colors);
  }

  const daltonismType = acropolisDaltonism.getDaltonism();
  if (daltonismType !== 'none') {
    acropolisDaltonism.applyDaltonismFilter(daltonismType);
  }

  const ty = acropolisTypography.getTypography();
  acropolisTypography.applyTypography(ty);

  updateAuthUI();
});