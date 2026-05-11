import api from './api';

export async function addReview(data) {
  // data: { car, rating, comment }
  const response = await api.post('/reviews', data);
  return response.data.data;
}

export async function getAllReviews() {
  const response = await api.get('/reviews');
  return response.data.data;
}

export async function updateReview(id, data) {
  const response = await api.put(`/reviews/${id}`, data);
  return response.data.data;
}

export async function deleteReview(id) {
  await api.delete(`/reviews/${id}`);
}
