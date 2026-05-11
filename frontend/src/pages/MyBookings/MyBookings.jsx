import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../../hooks/useBooking';
import { formatPrice } from '../../utils/formatPrice';
import { getDaysDiff } from '../../utils/formatDate';
import './MyBookings.css';

const STATUS_CONFIG = {
  upcoming: { label: 'En Attente', className: 'pending' },
  completed: { label: 'Confirmée', className: 'confirmed' },
  cancelled: { label: 'Refusée', className: 'refused' },
};

function MyBookings() {
  const { bookings, loading, cancelBooking } = useBooking();
  const [cancelId, setCancelId] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const handleCancel = async () => {
    setCancelling(true);
    try { await cancelBooking(cancelId); }
    catch { /* ignore */ }
    finally { setCancelling(false); setCancelId(null); }
  };

  const formatDateShort = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (loading) return (
    <div className="mb-page">
      <div className="mb-loading">
        <div className="mb-spinner"></div>
        <p>Chargement de vos réservations...</p>
      </div>
    </div>
  );

  return (
    <div className="mb-page">
      <div className="mb-container">
        {/* Header */}
        <div className="mb-header">
          <h1 className="mb-title">Historique des Réservations</h1>
          <p className="mb-subtitle">Consultez toutes vos réservations passées et à venir</p>
        </div>

        {bookings.length === 0 ? (
          <div className="mb-empty">
            <div className="mb-empty-icon">📋</div>
            <h3>Aucune réservation trouvée</h3>
            <p>Vous n'avez pas encore effectué de réservation.</p>
            <Link to="/cars" className="mb-browse-btn">Parcourir les voitures</Link>
          </div>
        ) : (
          <div className="mb-grid">
            {bookings.map((b) => {
              const days = getDaysDiff(b.startDate, b.endDate);
              const status = STATUS_CONFIG[b.status] || STATUS_CONFIG.upcoming;

              return (
                <div key={b._id} className="mb-card">
                  {/* Status Badge */}
                  <span className={`mb-status-badge mb-status--${status.className}`}>
                    {status.label}
                  </span>

                  {/* Car Image */}
                  <div className="mb-card-img-wrapper">
                    {b.car?.image ? (
                      <img src={b.car.image.startsWith('http') ? b.car.image : `http://localhost:5000${b.car.image}`} alt={b.car.brand} className="mb-card-img" />
                    ) : (
                      <div className="mb-card-emoji">🚗</div>
                    )}
                  </div>

                  {/* Car Info */}
                  <div className="mb-card-body">
                    <h3 className="mb-car-name">{b.car ? `${b.car.brand} ${b.car.model}` : 'Voiture supprimée'}</h3>
                    <p className="mb-car-matricule">{b.car?.location}</p>

                    {/* Dates */}
                    <div className="mb-card-dates">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                      <span>{formatDateShort(b.startDate)} - {formatDateShort(b.endDate)}</span>
                    </div>

                    {/* Duration */}
                    <div className="mb-card-duration">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                      <span>{days} jours</span>
                    </div>

                    {/* Price + Payment */}
                    <div className="mb-card-price-row">
                      <span className="mb-card-price">{formatPrice(b.totalPrice)}</span>
                      <span className="mb-card-payment">{b.paymentMethod === 'card' ? 'Carte' : 'Espèces'}</span>
                    </div>

                    {/* Review Button */}
                    <button className="mb-review-btn" disabled>Rédiger un avis</button>

                    {/* Extend Reservation (for upcoming/pending) */}
                    {b.status === 'pending' && b.car && (
                      <Link to={`/cars/${b.car._id}`} className="mb-extend-btn">
                        Détails du véhicule
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Cancel Modal */}
      {cancelId && (
        <div className="mb-modal-overlay" onClick={() => setCancelId(null)}>
          <div className="mb-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Annuler la réservation</h3>
            <p>Êtes-vous sûr de vouloir annuler cette réservation ? Cette action est irréversible.</p>
            <div className="mb-modal-actions">
              <button className="mb-modal-btn danger" onClick={handleCancel} disabled={cancelling}>
                {cancelling ? 'Annulation...' : 'Oui, Annuler'}
              </button>
              <button className="mb-modal-btn secondary" onClick={() => setCancelId(null)}>
                Garder la réservation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyBookings;
