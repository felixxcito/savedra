/* ============================================================
   AUTENTICACIÓN - Mock de API (fácilmente conectable a backend real)
   Registro: EXCLUSIVAMENTE para profesores
   Login: Profesores y Estudiantes
   ============================================================ */

import { appState } from "./state.js";

const USERS_KEY = "webconfig_users";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/* ============================================================
   API MOCK - Registro
   ============================================================ */
export async function register({ nombre, correo, contrasena, rol }) {
  /* Simulamos latencia de red */
  await _delay(400);

  const users = getUsers();

  if (users.find((u) => u.correo === correo)) {
    throw new Error("Ya existe un usuario con este correo electrónico");
  }

  if (rol !== "profesor") {
    throw new Error("El registro está disponible exclusivamente para profesores");
  }

  const user = {
    id: Date.now().toString(),
    nombre,
    correo,
    rol,
    fechaRegistro: new Date().toISOString(),
  };

  users.push(user);
  saveUsers(users);

  return { ...user, contrasena: "***ocultado***" };
}

/* ============================================================
   API MOCK - Login
   ============================================================ */
export async function login({ correo, contrasena }) {
  await _delay(500);

  const users = getUsers();
  const user = users.find((u) => u.correo === correo);

  if (!user) {
    throw new Error("Correo o contraseña incorrectos");
  }

  /* En un entorno real, aquí se verificaría el hash de bcrypt */
  const session = {
    userId: user.id,
    nombre: user.nombre,
    correo: user.correo,
    rol: user.rol,
    token: "mock-jwt-token-" + Date.now(),
    loggedInAt: new Date().toISOString(),
  };

  appState.setSession(session);
  return session;
}

/* ============================================================
   Cerrar sesión
   ============================================================ */
export function logout() {
  appState.clearSession();
}

/* ============================================================
   Obtener usuario actual
   ============================================================ */
export function getCurrentUser() {
  return appState.session;
}

export function isAuthenticated() {
  return appState.isAuthenticated();
}

export function isProfesor() {
  return appState.isProfesor();
}

/* ============================================================
   Utilidad: simular delay de red
   ============================================================ */
function _delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* ============================================================
   Semilla de usuarios de prueba (solo si no hay usuarios)
   ============================================================ */
export function seedDemoUsers() {
  const users = getUsers();
  if (users.length === 0) {
    const demo = [
      {
        id: "1",
        nombre: "Felix Arocha",
        correo: "profesor@ujap.edu",
        rol: "profesor",
        fechaRegistro: new Date().toISOString(),
      },
      {
        id: "2",
        nombre: "Estudiante Demo",
        correo: "estudiante@ujap.edu",
        rol: "estudiante",
        fechaRegistro: new Date().toISOString(),
      },
    ];
    saveUsers(demo);
  }
}