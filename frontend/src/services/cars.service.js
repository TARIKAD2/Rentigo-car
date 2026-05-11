import api from './api';

export async function getAllCars(filters = {}) {
  let params = new URLSearchParams();

  if (filters.brand) params.append('brand', filters.brand);
  if (filters.transmission) params.append('transmission', filters.transmission);
  if (filters.fuelType) params.append('fuelType', filters.fuelType);
  if (filters.category) params.append('category', filters.category);
  if (filters.search) params.append('search', filters.search);
  if (filters.available !== undefined) params.append('available', filters.available);
  if (filters.limit) params.append('limit', filters.limit);
  
  const response = await api.get(`/cars?${params.toString()}`);
  return response.data.data;
}

export async function getCarById(id) {
  const response = await api.get(`/cars/${id}`);
  return response.data.data;
}

export async function getFeaturedCars() {
  const response = await api.get('/cars?limit=10');
  return response.data.data;
}

export async function createCar(carData) {
  const response = await api.post('/cars', carData);
  return response.data.data;
}

export async function updateCar(id, carData) {
  const response = await api.put(`/cars/${id}`, carData);
  return response.data.data;
}

export async function deleteCar(id) {
  await api.delete(`/cars/${id}`);
}

export async function uploadCarImage(imageFile) {
  const formData = new FormData();
  formData.append('image', imageFile);
  const response = await api.post('/cars/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data.data;
}
