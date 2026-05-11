import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './BookingSuccess.css';

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    car,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
    email,
    reservationCode,
    confirmationCode,
    days,
    subtotal,
    total
  } = location.state || {};

  if (!car) {
    return (
      <div className="bk-confirm-page">
        <div className="bk-confirm-container">
          <h2>Oups ! Aucune donnée de réservation trouvée.</h2>
          <button className="bk-action-btn primary" onClick={() => navigate('/')}>Retour à l'accueil</button>
        </div>
      </div>
    );
  }

  const formatPrice = (price, currency = 'Dhs') => {
    return price?.toLocaleString('fr-FR') + ' ' + currency;
  };

  return (
    <div className="bk-confirm-page">
      <div className="bk-confirm-container">

        {/* ── Top Navigation / Steps ── */}
        <div className="bs-topbar">
          <div className="bs-topbar-text">
            <span className="bs-topbar-label">Facturation & Réservation</span>
            <span className="bs-topbar-car">{car.name}</span>
          </div>
          <div className="bs-topbar-steps">
            <span className="bs-step done">1</span>
            <span className="bs-step-line done"></span>
            <span className="bs-step done">2</span>
            <span className="bs-step-line done"></span>
            <span className="bs-step active">3</span>
          </div>
        </div>

        {/* ── Top: Confirmation Message + Timeline ── */}
        <div className="bk-confirm-top">
          <div className="bk-confirm-message">
            <h2>
              Votre réservation est confirmée !
              <span className="bk-confirm-check">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff">
                  <circle cx="12" cy="12" r="12" fill="#4CAF50" />
                  <polyline points="7 12 10 15 17 9" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </h2>
            <p className="bk-confirm-email-note">
              Nous avons envoyé les détails par e-mail à <strong>{email}</strong>
            </p>
            <p className="bk-confirm-agent-note">
              L'un de nos agents vous contactera sous peu pour confirmer les détails de votre réservation et répondre à toutes vos questions.
            </p>
            <div className="bk-confirm-brand">
              <p>Merci d'avoir choisi</p>
              <span className="bk-confirm-brand-name">Rintigo!</span>
            </div>
          </div>
          <div className="bk-confirm-timeline">
            <div className="bk-ct-item">
              <div className="bk-ct-dot"></div>
              <div className="bk-ct-info">
                <span className="bk-ct-label">Prise en charge</span>
                <span className="bk-ct-date">{new Date(`${pickupDate}T${pickupTime}`).toLocaleDateString('fr-FR', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                <span className="bk-ct-time">{pickupTime}</span>
              </div>
            </div>
            <div className="bk-ct-line"></div>
            <div className="bk-ct-item">
              <div className="bk-ct-dot return"></div>
              <div className="bk-ct-info">
                <span className="bk-ct-label">Restitution</span>
                <span className="bk-ct-date">{new Date(`${returnDate}T${returnTime}`).toLocaleDateString('fr-FR', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                <span className="bk-ct-time">{returnTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Title ── */}
        <h3 className="bk-confirm-recap-title">Voici le récapitulatif de votre location</h3>

        {/* ── Bottom: Details + Payment ── */}
        <div className="bk-confirm-bottom">
          {/* Left: Reservation + Vehicle */}
          <div className="bk-confirm-left">
            {/* Reservation Details */}
            <div className="bk-confirm-card">
              <h4>Détails de la réservation</h4>
              <div className="bk-confirm-detail-row">
                <span>Numéro de réservation</span>
                <strong>{reservationCode}</strong>
              </div>
              <div className="bk-confirm-detail-row">
                <span>Code de confirmation</span>
                <strong>{confirmationCode}</strong>
              </div>
              <div className="bk-confirm-detail-row">
                <span>Jours de location</span>
                <strong>{days}</strong>
              </div>
            </div>

            {/* Vehicle Characteristics */}
            <div className="bk-confirm-card">

              <p className="bk-confirm-veh-name">{car.name}</p>
              <p className="bk-confirm-veh-type">{car.category || 'Economy'}</p>
              <div className="bk-confirm-veh-img">
                <img src={car.image} alt={car.name} />
              </div>
            </div>
          </div>

          {/* Right: Payment Summary */}
          <div className="bk-confirm-right">
            <div className="bk-confirm-card bk-confirm-payment">
              <h4>Récapitulatif du paiement</h4>
              <div className="bk-confirm-pay-row">
                <span>Sous-total</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <div className="bk-confirm-pay-row">
                <span>Taxe</span>
                <strong>0 Dhs</strong>
              </div>
              <div className="bk-confirm-pay-divider"></div>
              <div className="bk-confirm-pay-row bk-confirm-pay-total">
                <span>Prix total de la location</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <p className="bk-confirm-pay-note">Prix global incluant la remise sur la location</p>
            </div>

            {/* Important Notice */}
            <div className="bk-confirm-notice">
              <p>
                <strong>Un permis de conduire valide, une pièce d'identité et une caution</strong> sont requis lors de la prise en charge.
              </p>
              <p>Veuillez consulter nos conditions de location avant votre voyage.</p>
              <p className="bk-confirm-contact">
                Pour toute modification de votre réservation, n'hésitez pas à nous contacter à l'adresse suivante : <strong>07082-8195</strong> ou contactez nous via le <strong>Chat en direct</strong> Disponible sur l'application
              </p>
            </div>
          </div>
        </div>

        {/* ── Action Buttons ── */}
        <div className="bk-confirm-actions">
          <button className="bk-action-btn primary finish" onClick={() => navigate('/my-bookings')}>
            Consulter la Réservation
          </button>
        </div>

      </div>
    </div>
  );
};

export default BookingSuccess;
