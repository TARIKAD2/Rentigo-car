import api from './api';

export async function createBooking(data) {
  // data: { carId, startDate, endDate }
  const response = await api.post('/bookings', data);
  return response.data.data;
}

export async function getUserBookings() {
  const response = await api.get('/bookings'); // Fixed to use centralized bookings endpoint
  return response.data.data;
}

export async function getAllBookings() {
  const response = await api.get('/bookings');
  return response.data.data;
}

export async function getBookingById(id) {
  const response = await api.get(`/bookings/${id}`);
  return response.data.data;
}

export async function updateBookingStatus(id, status) {
  const response = await api.put(`/bookings/${id}/status`, { status });
  return response.data.data;
}

export async function deleteBooking(id) {
  await api.delete(`/bookings/${id}`);
}

export async function cancelBooking(id) {
  await api.delete(`/bookings/${id}`);
}
