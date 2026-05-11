import api from './api';

export async function login(email, password) {
  const response = await api.post('/auth/login', { email, password });
  const { token, user } = response.data;

  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));

  return user;
}

export async function register(name, email, password, role) {
  const response = await api.post('/auth/register', { name, email, password, role });
  const { token, user } = response.data;

  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));

  return user;
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export function getCurrentUser() {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  }
  return null;
}

export function isAuthenticated() {
  return !!localStorage.getItem('token');
}

export async function updateProfile(data) {
  const response = await api.put('/users/me', data);
  const updatedUser = response.data.data || response.data.user;
  localStorage.setItem('user', JSON.stringify(updatedUser));
  return updatedUser;
}
