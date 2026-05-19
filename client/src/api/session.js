const USER_KEY = 'bn_user';
const ADMIN_KEY = 'bn_admin';

export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.removeItem(ADMIN_KEY);
}

export function saveAdmin(admin) {
  localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
  localStorage.removeItem(USER_KEY);
}

export function getUser() {
  return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
}

export function getAdmin() {
  return JSON.parse(localStorage.getItem(ADMIN_KEY) || 'null');
}

export function logout() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(ADMIN_KEY);
}
