import React, { useState, useEffect } from 'react';
import { getOwnerBookings } from '../../services/owner.service';
import { updateBookingStatus } from '../../services/booking.service';
import { Check, X, Clock, Play } from 'lucide-react';
import './OwnerBookings.css';

const OwnerBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await getOwnerBookings();
      setBookings(data);
    } catch (error) {
      console.error('Failed to fetch owner bookings', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      setBookings(bookings.map(b => b._id === id ? { ...b, status } : b));
    } catch (error) {
      alert('Échec de la mise à jour');
    }
  };

  const translateStatus = (s) => {
    const map = {
      'pending': 'en attente',
      'confirmed': 'confirmé',
      'cancelled': 'annulé',
      'completed': 'terminé'
    };
    return map[s] || s;
  };

  if (loading) return <div className="owner-loading">Chargement des réservations...</div>;

  return (
    <div className="owner-page">
      <div className="owner-page-header">
        <h1>Réservations sur mes voitures</h1>
      </div>

      <div className="ow-table-container">
        <table className="ow-table">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Voiture</th>
              <th>Dates</th>
              <th>Prix</th>
              <th>Statut</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking._id}>
                <td>
                  <strong>{booking.user?.name}</strong>
                  <div className="ow-small-text">{booking.user?.email}</div>
                </td>
                <td>{booking.car?.brand} {booking.car?.model}</td>
                <td>
                  <div className="ow-date-range">
                    {new Date(booking.startDate).toLocaleDateString()} {'->'} {new Date(booking.endDate).toLocaleDateString()}
                  </div>
                  <div className="ow-small-text">{booking.totalDays} jours</div>
                </td>
                <td><strong>{booking.totalPrice} DH</strong></td>
                <td>
                  <span className={`ow-pill ${booking.status}`}>
                    {translateStatus(booking.status)}
                  </span>
                </td>
                <td>
                  <div className="ow-booking-actions">
                    {booking.status === 'pending' && (
                      <>
                        <button onClick={() => handleStatusChange(booking._id, 'confirmed')} className="confirm-btn" title="Confirmer"><Check size={16}/></button>
                        <button onClick={() => handleStatusChange(booking._id, 'cancelled')} className="cancel-btn" title="Annuler"><X size={16}/></button>
                      </>
                    )}
                    {booking.status === 'confirmed' && (
                      <button onClick={() => handleStatusChange(booking._id, 'completed')} className="complete-btn" title="Marquer comme terminé"><Play size={16}/></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OwnerBookings;
