import api from './api';

/**
 * Create a new booking.
 * @param {Object} data - { car_id, start_date, end_date }
 * @returns {Promise<Object>}
 */
export async function createBooking(data) {
  const response = await api.post('/bookings', data);
  return response.data.data;
}

/**
 * Get all bookings for the current user.
 * @returns {Promise<Array>}
 */
export async function getUserBookings() {
  const response = await api.get('/users/me/bookings');
  return response.data.data;
}

/**
 * Cancel a booking.
 * @param {string} id
 * @returns {Promise<Object>}
 */
export async function cancelBooking(id) {
  const response = await api.patch(`/bookings/${id}/cancel`);
  return response.data.data;
}

/**
 * Get a single booking by ID.
 * @param {string} id
 * @returns {Promise<Object>}
 */
export async function getBookingById(id) {
  const response = await api.get(`/bookings/${id}`);
  return response.data.data;
}
