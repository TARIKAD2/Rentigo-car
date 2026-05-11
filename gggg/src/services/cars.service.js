import api from './api';

/**
 * Get all cars, with optional filters.
 * @param {Object} filters - { location, transmission, fuel, minPrice, maxPrice, search }
 * @returns {Promise<Array>}
 */
export async function getAllCars(filters = {}) {
  let params = new URLSearchParams();

  if (filters.location) params.append('location', filters.location);
  if (filters.transmission) params.append('transmission', filters.transmission);
  if (filters.fuel) params.append('fuel_type', filters.fuel);
  if (filters.maxPrice) params.append('max_price', filters.maxPrice);
  
  // Note: search and minPrice aren't implemented on the backend yet, but we'll pass them if needed later
  
  const response = await api.get(`/cars?${params.toString()}`);
  return response.data.data;
}

/**
 * Get a single car by ID.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function getCarById(id) {
  try {
    const response = await api.get(`/cars/${id}`);
    return response.data.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return null;
    }
    throw error;
  }
}

/**
 * Get featured cars only.
 * @returns {Promise<Array>}
 */
export async function getFeaturedCars() {
  const response = await api.get('/cars');
  const cars = response.data.data;
  return cars.filter((c) => c.featured);
}

/**
 * Get unique locations from all cars.
 * @returns {Promise<Array<string>>}
 */
export async function getLocations() {
  const response = await api.get('/cars');
  const cars = response.data.data;
  return [...new Set(cars.map((c) => c.location))];
}

/**
 * Get cars owned by the current user.
 * @returns {Promise<Array>}
 */
export async function getMyCars() {
  const response = await api.get('/cars/my-cars');
  return response.data.data;
}

/**
 * Create a new car.
 * @param {Object|FormData} carData 
 * @returns {Promise<Object>}
 */
export async function createCar(carData) {
  const response = await api.post('/cars', carData);
  return response.data.data;
}

/**
 * Delete a car.
 * @param {string} id 
 * @returns {Promise<void>}
 */
export async function deleteCar(id) {
  await api.delete(`/cars/${id}`);
}
