import { useState, useEffect, useCallback } from 'react';
import * as bookingService from '../services/booking.service';

/**
 * Hook to manage user bookings.
 * @returns {{ bookings, loading, error, createBooking, cancelBooking, refetch }}
 */
export function useBooking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await bookingService.getUserBookings();
      setBookings(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const createBooking = async (data) => {
    const booking = await bookingService.createBooking(data);
    setBookings((prev) => [...prev, booking]);
    return booking;
  };

  const cancelBooking = async (id) => {
    const updated = await bookingService.cancelBooking(id);
    setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
    return updated;
  };

  return { bookings, loading, error, createBooking, cancelBooking, refetch: fetchBookings };
}

/**
 * Hook to fetch a single booking by ID.
 * @param {number|string} id
 * @returns {{ booking, loading, error }}
 */
export function useBookingById(id) {
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      try {
        setLoading(true);
        const data = await bookingService.getBookingById(id);
        setBooking(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch booking');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  return { booking, loading, error };
}
