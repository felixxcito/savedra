/* ============================================================
   HOME ACADÉMICO - Programación III (PRO04405)
   Renderizado de la vista principal con metadatos, competencia,
   unidades, estrategias y referencias.
   ============================================================ */

import { MATERIA } from "./config.js";

/* ============================================================
   Renderizar metadata de la materia
   ============================================================ */
function renderMeta() {
  const container = document.getElementById("materia-meta");
  if (!container) return;

  container.innerHTML = `
    <div class="meta-item">
      <span class="label">Universidad</span>
      <span class="value">${MATERIA.universidad}</span>
    </div>
    <div class="meta-item">
      <span class="label">Facultad</span>
      <span class="value">${MATERIA.facultad}</span>
    </div>
    <div class="meta-item">
      <span class="label">Carrera</span>
      <span class="value">${MATERIA.carrera}</span>
    </div>
    <div class="meta-item">
      <span class="label">Unidad Curricular</span>
      <span class="value">${MATERIA.unidadCurricular}</span>
    </div>
    <div class="meta-item">
      <span class="label">Código</span>
      <span class="value">${MATERIA.codigo}</span>
    </div>
    <div class="meta-item">
      <span class="label">Carácter</span>
      <span class="value">${MATERIA.caracter}</span>
    </div>
    <div class="meta-item">
      <span class="label">Semestre</span>
      <span class="value">${MATERIA.semestre}</span>
    </div>
    <div class="meta-item">
      <span class="label">Créditos</span>
      <span class="value">${MATERIA.creditos} UC</span>
    </div>
    <div class="meta-item">
      <span class="label">Prelación</span>
      <span class="value">${MATERIA.prelacion}</span>
    </div>
    <div class="meta-item">
      <span class="label">Horas Teoría</span>
      <span class="value">${MATERIA.horasSemanales.teoria} sem.</span>
    </div>
    <div class="meta-item">
      <span class="label">Horas Práctica</span>
      <span class="value">${MATERIA.horasSemanales.practica} sem.</span>
    </div>
    <div class="meta-item">
      <span class="label">Horas Laboratorio</span>
      <span class="value">${MATERIA.horasSemanales.laboratorio} sem.</span>
    </div>
    <div class="meta-item">
      <span class="label">Horas Totales</span>
      <span class="value">${MATERIA.horasTotalesSemestrales}</span>
    </div>
  `;
}

/* ============================================================
   Renderizar competencia general
   ============================================================ */
function renderCompetencia() {
  const container = document.getElementById("competencia-contenido");
  if (!container) return;

  container.innerHTML = `
    <p>${MATERIA.competenciaGeneral}</p>
  `;
}

/* ============================================================
   Renderizar unidades de aprendizaje
   ============================================================ */
function renderUnidades() {
  const container = document.getElementById("unidades-list");
  if (!container) return;

  container.innerHTML = MATERIA.unidades.map(
    (u) => `
    <div class="unit-card">
      <div class="unit-header">
        <span class="unit-badge">Unidad ${u.num}</span>
        <span class="unit-name">${u.nombre}</span>
      </div>
      <p class="unit-description">${u.contenido}</p>
    </div>
    `
  ).join("");
}

/* ============================================================
   Renderizar estrategias metodológicas
   ============================================================ */
function renderEstrategias() {
  const container = document.getElementById("estrategias-list");
  if (!container) return;

  container.innerHTML = MATERIA.estrategiasMetodologicas.map(
    (e) => `<li>${e}</li>`
  ).join("");
}

/* ============================================================
   Renderizar referencias bibliográficas
   ============================================================ */
function renderReferencias() {
  const container = document.getElementById("referencias-list");
  if (!container) return;

  container.innerHTML = MATERIA.referencias.map(
    (r) => `<li>${r}</li>`
  ).join("");
}

/* ============================================================
   Entrada principal
   ============================================================ */
export function renderHome() {
  renderMeta();
  renderCompetencia();
  renderUnidades();
  renderEstrategias();
  renderReferencias();
}