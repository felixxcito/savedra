/* ============================================================
   Módulo Home - Acrópolis Programación III
   ============================================================ */
const MATERIA = {
  nombre: 'Programación III',
  codigo: 'PRO04405',
  universidad: 'Universidad José Antonio Páez',
  facultad: 'Facultad de Ingeniería',
  carrera: 'Carrera de Computación',
  competencia:
    'Diseña e implementa algoritmos robustos y eficientes de forma modular, para resolver problemas de ingeniería donde se describe de manera eficiente las fases de diseño, construcción y pruebas; utilizando para ello el paradigma de la programación orientada a objetos y otras herramientas actualizadas de la ciencia y tecnología de la computación.',
  unidades: [
    {
      num: 'I',
      nombre: 'Conceptos Básicos de Programación Orientada a Objetos',
      descripcion:
        'Define la Abstracción, Tipos de datos abstractos (TDA), Objetos y Clases, Encapsulamiento de la información, Control de acceso y visibilidad. Crea Clases a partir de los tipos de datos abstractos y objetos de las clases definidas.',
    },
    {
      num: 'II',
      nombre: 'Herencia',
      descripcion:
        'Identifica los mecanismos de herencia, herencia simple y múltiple, clase base, clase derivada y la jerarquía de clase. Realiza programas usando los mecanismos de herencia, herencia simple y múltiple, clase base, clase derivada y la jerarquía de clase.',
    },
    {
      num: 'III',
      nombre: 'Polimorfismo',
      descripcion:
        'Define polimorfismo, objetos polimórficos, sobrecarga y sobreposición, clases abstractas y métodos abstractos, mecanismos de herencia a partir de una clase abstracta, vínculos estáticos y dinámicos e Interfaz. Identifica en un programa los tipos de polimorfismo (inserciones, deleciones, cambios en el número de secuencias repetidas).',
    },
    {
      num: 'IV',
      nombre: 'Ambiente Gráfico',
      descripcion:
        'Define ambiente gráfico, componentes, contenedores, eventos. Crea un ambiente gráfico en Java. Distingue los diferentes elementos propios de una aplicación gráfica.',
    },
  ],
};

function renderHome() {
  const container = document.getElementById('home-content');
  if (!container) return;

  const unidadesHtml = MATERIA.unidades
    .map(
      (u) => `
      <div class="unit-card">
        <div class="unit-header">
          <span class="unit-number">Unidad ${u.num}</span>
          <span class="unit-name">${u.nombre}</span>
        </div>
        <p class="unit-description">${u.descripcion}</p>
      </div>
    `
    )
    .join('');

  container.innerHTML = `
    <div class="home-header">
      <h1>Acrópolis - ${MATERIA.nombre}</h1>
      <div class="materia-meta">
        <p><strong>Código:</strong> ${MATERIA.codigo}</p>
        <p><strong>Universidad:</strong> ${MATERIA.universidad}</p>
        <p><strong>Facultad:</strong> ${MATERIA.facultad}</p>
        <p><strong>Carrera:</strong> ${MATERIA.carrera}</p>
      </div>
    </div>

    <div class="competencia">
      <h2>Competencia General</h2>
      <p>${MATERIA.competencia}</p>
    </div>

    <div class="unidades-grid">
      <h2>Unidades de Aprendizaje</h2>
      <div class="unidades-list">
        ${unidadesHtml}
      </div>
    </div>
  `;
}

window.acropolisHome = {
  renderHome,
  MATERIA,
};