/* ============================================================
   Módulo de autenticación (localStorage)
   ============================================================ */
const USERS_KEY = 'acropolis_users';
const SESSION_KEY = 'acropolis_session';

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

function register(username, password, role) {
  const users = getUsers();
  if (users.find((u) => u.username === username)) {
    throw new Error('El usuario ya existe');
  }
  if (!['profesor', 'estudiante'].includes(role)) {
    throw new Error('Rol inválido');
  }
  const user = {
    id: Date.now().toString(),
    username,
    password,
    role,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);
  return user;
}

function login(username, password) {
  const users = getUsers();
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) {
    throw new Error('Credenciales inválidas');
  }
  const session = {
    userId: user.id,
    username: user.username,
    role: user.role,
    loggedInAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function isAuthenticated() {
  return !!getSession();
}

function getCurrentUser() {
  const session = getSession();
  if (!session) return null;
  return getUsers().find((u) => u.id === session.userId) || null;
}

window.acropolisAuth = {
  register,
  login,
  logout,
  getSession,
  isAuthenticated,
  getCurrentUser,
  getUsers,
};