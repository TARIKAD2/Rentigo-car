import API from './api';

export const getOwnerStats = async () => {
  const response = await API.get('/owner/stats');
  return response.data.data;
};

export const getOwnerCars = async () => {
  const response = await API.get('/owner/cars');
  return response.data.data;
};

export const getOwnerBookings = async () => {
  const response = await API.get('/owner/bookings');
  return response.data.data;
};

export const getOwnerReviews = async () => {
  const response = await API.get('/owner/reviews');
  return response.data.data;
};
