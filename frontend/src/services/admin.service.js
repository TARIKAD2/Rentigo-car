import api from './api';

export async function getStats() {
  const response = await api.get('/admin/stats');
  return response.data.data;
}

export async function getAllUsers() {
  const response = await api.get('/users');
  return response.data.data;
}

export async function updateUserRole(id, role) {
  const response = await api.put(`/users/${id}/role`, { role });
  return response.data.data;
}

export async function deleteUser(id) {
  await api.delete(`/users/${id}`);
}
