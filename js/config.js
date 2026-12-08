/* ============================================================
   CONFIGURACIÓN ACADÉMICA - PROGRAMACIÓN III (PRO04405)
   Universidad José Antonio Páez - Facultad de Ingeniería
   Carrera de Computación
   ============================================================ */

export const MATERIA = {
  nombre: "Programación III",
  codigo: "PRO04405",
  unidadCurricular: "Programación III",
  caracter: "Obligatorio",
  semestre: "4to",
  creditos: 4,
  prelacion: "PRO03305",
  horasSemanales: {
    teoria: 2,
    practica: 0,
    laboratorio: 3,
  },
  horasTotalesSemestrales: 208,
  universidad: "Universidad José Antonio Páez",
  facultad: "Facultad de Ingeniería",
  carrera: "Carrera de Computación",

  competenciaGeneral:
    "Diseña e implementa algoritmos robustos y eficientes de forma modular, para resolver problemas de ingeniería donde describe de manera eficiente las fases de diseño, construcción y pruebas; utilizando para ello el paradigma de la programación orientada a objetos y otras herramientas actualizadas de la ciencia y tecnología de la computación.",

  sinopsis:
    "Conceptos básicos de programación orientada a objetos.",

  unidades: [
    {
      num: "I",
      nombre: "Conceptos Básicos de Programación Orientada a Objetos",
      contenido:
        "Abstracción, Tipos de datos abstractos (TDA), Objetos y Clases, Encapsulamiento de la información, Control de acceso y visibilidad. Creación de clases a partir de TDA y objetos de clases definidas.",
    },
    {
      num: "II",
      nombre: "Herencia",
      contenido:
        "Mecanismos de herencia, herencia simple y múltiple, clase base, clase derivada y jerarquía de clases. Programas usando estos mecanismos.",
    },
    {
      num: "III",
      nombre: "Polimorfismo",
      contenido:
        "Polimorfismo, objetos polimórficos, sobrecarga y sobreposición, clases abstractas y métodos abstractos, herencia a partir de clase abstracta, vínculos estáticos y dinámicos e interfaz. Identificación de tipos de polimorfismo (inserciones, deleciones, cambios en el número de secuencias repetidas).",
    },
    {
      num: "IV",
      nombre: "Ambiente Gráfico",
      contenido:
        "Ambiente gráfico, componentes, contenedores, eventos. Creación de ambiente gráfico en Java y distinción de elementos propios de una aplicación gráfica.",
    },
  ],

  estrategiasMetodologicas: [
    "Clase magistral",
    "Guía práctica",
    "Resolución de ejercicios",
    "Exposición",
    "Lluvia de ideas",
  ],

  referencias: [
    "Blasco, Y. (2020). Introducción a la Programación Orientada a Objetos. Editorial S.L.",
    "Blasco, F. (2019). Programación Orientada a Objetos en Java. Editorial RA-Ma.",
    "Ceballos, F. (1997). Programación Orientada a Objetos con C++. Editorial RA-Ma.",
    "Deitel, P. & Deitel, H. (2014). Cómo programar en Java 9a edición. Editorial Pearson.",
    "Gamma, E. (2002). Patrones de Diseño: Elementos de Software Orientado a Objetos. Editorial Reverté.",
    "Moreno, F. (2000). Introducción a la POO. Grupo EIROS.",
  ],
};

/* ===== Colores por defecto del configurador ===== */
export const DEFAULT_PALETTE = {
  name: "Paleta por defecto",
  colors: {
    primary: "#2563eb",
    secondary: "#64748b",
    accent: "#0ea5e9",
    background: "#ffffff",
    surface: "#f1f5f9",
    text: "#0f172a",
    textSecondary: "#64748b",
    border: "#e2e8f0",
    error: "#ef4444",
    success: "#10b981",
    warning: "#f59e0b",
    info: "#3b82f6",
  },
};

/* ===== Tipografías disponibles ===== */
export const FONT_FAMILIES = [
  { value: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", label: "Sistema (Sans-serif)" },
  { value: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", label: "Segoe UI" },
  { value: "Georgia, 'Times New Roman', serif", label: "Georgia (Serif)" },
  { value: "'Courier New', Courier, monospace", label: "Courier New (Monoespaciada)" },
  { value: "Verdana, Geneva, sans-serif", label: "Verdana" },
];

export const FONT_SIZES = [
  { value: "14px", label: "14px (Pequeña)" },
  { value: "16px", label: "16px (Base)" },
  { value: "18px", label: "18px (Grande)" },
  { value: "20px", label: "20px (Muy grande)" },
];

/* ===== Tipos de daltonismo ===== */
export const DALTONISM_TYPES = [
  { value: "none", label: "Ninguno (visión normal)" },
  { value: "protanopia", label: "Protanopía (rojo-verde)" },
  { value: "deuteranopia", label: "Deuteranopía (rojo-verde)" },
  { value: "tritanopia", label: "Tritanopía (azul-amarillo)" },
  { value: "achromatopsia", label: "Acromatopsia (escala de grises)" },
];