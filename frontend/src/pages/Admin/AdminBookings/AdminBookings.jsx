import React, { useState, useEffect } from 'react';
import { getAllBookings, updateBookingStatus, deleteBooking } from '../../../services/booking.service';
import { Trash2, Check, Clock, X, Info } from 'lucide-react';
import './AdminBookings.css';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await getAllBookings();
      setBookings(data);
    } catch (error) {
      console.error('Failed to fetch bookings', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateBookingStatus(id, newStatus);
      setBookings(bookings.map(b => b._id === id ? { ...b, status: newStatus } : b));
    } catch (error) {
      alert('Échec de la mise à jour');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette réservation ?')) {
      try {
        await deleteBooking(id);
        setBookings(bookings.filter(b => b._id !== id));
      } catch (error) {
        alert('Échec de la suppression');
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <Check size={14} />;
      case 'pending': return <Clock size={14} />;
      case 'cancelled': return <X size={14} />;
      default: return <Info size={14} />;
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

  if (loading) return <div>Chargement des réservations...</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Gérer les réservations</h1>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Voiture</th>
              <th>Dates</th>
              <th>Prix Total</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking._id}>
                <td>
                  <div className="user-info-cell">
                    <strong>{booking.user?.name || 'Utilisateur supprimé'}</strong>
                    <span>{booking.user?.email}</span>
                  </div>
                </td>
                <td>
                  <div className="car-info-compact">
                    <strong>{booking.car?.brand} {booking.car?.model}</strong>
                  </div>
                </td>
                <td>
                  <div className="dates-cell">
                    <span>{new Date(booking.startDate).toLocaleDateString()}</span>
                    <span className="date-separator">au</span>
                    <span>{new Date(booking.endDate).toLocaleDateString()}</span>
                    <small>{booking.totalDays} jours</small>
                  </div>
                </td>
                <td><strong>{booking.totalPrice} DH</strong></td>
                <td>
                  <div className={`status-pill ${booking.status}`}>
                    {getStatusIcon(booking.status)}
                    {translateStatus(booking.status)}
                  </div>
                </td>
                <td>
                  <div className="admin-actions">
                    {booking.status === 'pending' && (
                      <button 
                        onClick={() => handleStatusChange(booking._id, 'confirmed')}
                        className="action-btn confirm-btn"
                        title="Confirmer la réservation"
                      >
                        <Check size={18} />
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(booking._id)} 
                      className="action-btn delete-btn"
                      title="Supprimer la réservation"
                    >
                      <Trash2 size={18} />
                    </button>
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

export default AdminBookings;
