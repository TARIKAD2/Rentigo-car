import { useState, useEffect, useCallback } from 'react';
import * as carsService from '../services/cars.service';

/**
 * Hook to fetch all cars with optional filters.
 * @param {Object} filters - { location, transmission, fuel, minPrice, maxPrice, search }
 * @returns {{ cars, loading, error, refetch }}
 */
export function useCars(filters = {}) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCars = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await carsService.getAllCars(filters);
      setCars(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch cars');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  return { cars, loading, error, refetch: fetchCars };
}

/**
 * Hook to fetch featured cars.
 * @returns {{ cars, loading, error }}
 */
export function useFeaturedCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const data = await carsService.getFeaturedCars();
        setCars(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch featured cars');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return { cars, loading, error };
}

/**
 * Hook to fetch a single car by ID.
 * @param {number|string} id
 * @returns {{ car, loading, error }}
 */
export function useCarById(id) {
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await carsService.getCarById(id);
        if (!data) throw new Error('Car not found');
        setCar(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch car');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  return { car, loading, error };
}
