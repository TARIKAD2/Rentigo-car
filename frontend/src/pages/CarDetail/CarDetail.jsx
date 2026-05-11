import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCarById } from '../../hooks/useCars';
import { useAuth } from '../../hooks/useAuth';
import { formatPrice } from '../../utils/formatPrice';
import RangeDatePicker from '../../components/ui/SearchBar/RangeDatePicker';
import TimeSelect from '../../components/ui/SearchBar/TimeSelect';
import './CarDetail.css';

/* ── City coordinates for the map ── */
const CITY_COORDS = {
  'Casablanca': { lat: 33.5731, lng: -7.5898 },
  'Marrakech': { lat: 31.6295, lng: -7.9811 },
  'Rabat': { lat: 34.0209, lng: -6.8416 },
  'Tanger': { lat: 35.7595, lng: -5.8340 },
  'Agadir': { lat: 30.4278, lng: -9.5981 },
  'Fès': { lat: 34.0331, lng: -5.0003 },
};

/* ── Mock reviews ── */
const MOCK_REVIEWS = [
  { id: 1, author: 'Mounir K.', avatar: 'M', date: '2026-04-28', rating: 5, text: 'Voiture impeccable et en parfait état. Le propriétaire était très réactif. Je recommande !' },
  { id: 2, author: 'Salma B.', avatar: 'S', date: '2026-04-15', rating: 4, text: 'Très bonne expérience. Voiture propre et bien entretenue, livraison à l\'heure.' },
  { id: 3, author: 'Yassir T.', avatar: 'Y', date: '2026-03-22', rating: 5, text: 'Excellente voiture pour notre voyage à Essaouira. Confort et performance au rendez-vous.' },
];

function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { car, loading, error } = useCarById(id);
  const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnTime, setReturnTime] = useState('10:00');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [durationError, setDurationError] = useState('');

  /* ── Review form state ── */
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) { navigate('/login'); return; }
    if (!userRating || !commentText.trim()) return;
    
    setSubmittingReview(true);
    try {
      const { addReview } = await import('../../services/review.service');
      await addReview({
        car: car.id || car._id,
        rating: userRating,
        comment: commentText.trim()
      });
      
      // Refresh car data to get new reviews (or manually update if needed)
      window.location.reload(); 
    } catch (error) {
      alert('Échec de l\'ajout de l\'avis');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return (
    <div className="cardetail-page">
      <div className="cardetail-skeleton">
        <div className="skeleton-hero"></div>
        <div className="skeleton-body-container">
          <div className="skeleton-main"></div>
          <div className="skeleton-side"></div>
        </div>
      </div>
    </div>
  );

  if (error || !car) return (
    <div className="cardetail-page">
      <div className="cardetail-empty">
        <div className="empty-icon-large">🚗</div>
        <h2>Véhicule introuvable</h2>
        <p>Le véhicule que vous recherchez a peut-être été déplacé ou n'est plus disponible.</p>
        <Link to="/cars" className="back-link">Retour à la flotte</Link>
      </div>
    </div>
  );



  const calculateDays = () => {
    if (!dateRange.startDate || !dateRange.endDate) return 0;
    const startStr = dateRange.startDate.toISOString().split('T')[0];
    const endStr = dateRange.endDate.toISOString().split('T')[0];
    const start = new Date(`${startStr}T${pickupTime}`);
    const end = new Date(`${endStr}T${returnTime}`);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const formatDateLabel = (dateObj, timeStr) => {
    if (!dateObj) return '';
    const dateStr = dateObj.toISOString().split('T')[0];
    const date = new Date(`${dateStr}T${timeStr}`);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + ` • ${timeStr}`;
  };

  const handleBooking = () => {
    const days = calculateDays();
    if (days < 5) {
      setDurationError(`Attention : Une location minimale de 5 jour(s) est requise. Vous avez sélectionné ${days} jour(s). Veuillez prolonger votre période de location.`);
      setShowConfirmPopup(false);
      return;
    }
    setDurationError('');
    setShowConfirmPopup(true);
  };

  const confirmReservation = () => {
    if (!isLoggedIn) { navigate('/login'); return; }
    const params = new URLSearchParams();
    if (dateRange.startDate) params.set('pickup', dateRange.startDate.toISOString().split('T')[0]);
    if (dateRange.endDate) params.set('return', dateRange.endDate.toISOString().split('T')[0]);
    if (pickupTime) params.set('pickupTime', pickupTime);
    if (returnTime) params.set('returnTime', returnTime);
    navigate(`/booking/${car.id || car._id}?${params.toString()}`);
  };

  const defaultMainImg = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80";
  const interiorImg1 = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80";
  const interiorImg2 = "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80";

  // Use car.images if available, otherwise use car.image, then fallbacks
  const images = (car.images && car.images.length > 0) 
    ? car.images.map(img => img.startsWith('http') ? img : `http://localhost:5000${img}`)
    : [car.image || defaultMainImg, interiorImg1, interiorImg2];

  const handlePrevImage = () => setCurrentImageIndex((p) => (p === 0 ? images.length - 1 : p - 1));
  const handleNextImage = () => setCurrentImageIndex((p) => (p === images.length - 1 ? 0 : p + 1));

  /* ── Map URL ── */
  const coords = CITY_COORDS[car.location] || CITY_COORDS['Casablanca'];
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${coords.lng - 0.04},${coords.lat - 0.02},${coords.lng + 0.04},${coords.lat + 0.02}&layer=mapnik&marker=${coords.lat},${coords.lng}`;

  /* ── Star renderer ── */
  const renderStars = (count) => (
    <div className="stars-row">
      {[1, 2, 3, 4, 5].map(s => (
        <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill={s <= count ? '#FEC606' : '#ddd'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );

  return (
    <div className="cardetail-page">

      {/* ═══ Top Bar ═══ */}
      <div className="cd-topbar">
        <div className="cd-topbar-inner">
          <button className="cd-back-btn" onClick={() => navigate('/cars')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <h1 className="cd-topbar-title">{car.name} - {car.transmission}</h1>
          <div className="cd-topbar-steps">
            <span className="cd-step active">1</span>
            <span className="cd-step-line"></span>
            <span className="cd-step">2</span>
            <span className="cd-step-line"></span>
            <span className="cd-step">3</span>
          </div>
        </div>
      </div>

      <div className="cd-container">

        {/* ═══ Main 2-Column Layout ═══ */}
        <div className="cd-layout">

          {/* ── LEFT: Image Card ── */}
          <div className="cd-left">
            <div className="cd-image-card">
              {/* Badges row */}
              <div className="cd-badges-row">
                <span className="cd-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  {car.rating}
                </span>
                <span className="cd-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                  {car.year}
                </span>
                <span className="cd-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  {car.owner?.trips || 0} Trajets
                </span>
                <div className="cd-badges-right">
                  <span className="cd-badge clickable" onClick={() => setIsGalleryModalOpen(true)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                    {images.length}+
                  </span>
                </div>
              </div>

              {/* Car image carousel */}
              <div className="cd-image-container">
                <div className="cd-image-track" style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}>
                  {images.map((img, idx) => (
                    <img key={idx} src={img} alt={`${car.name} - vue ${idx + 1}`} className="cd-car-image" onClick={() => setIsGalleryModalOpen(true)} />
                  ))}
                </div>
                <button className="cd-nav-btn cd-nav-prev" onClick={handlePrevImage}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <button className="cd-nav-btn cd-nav-next" onClick={handleNextImage}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
                {/* Dots */}
                <div className="cd-dots">
                  {images.map((_, i) => (
                    <button key={i} className={`cd-dot ${i === currentImageIndex ? 'active' : ''}`} onClick={() => setCurrentImageIndex(i)} />
                  ))}
                </div>
              </div>

              {/* Caractéristiques (Moved from below) */}
              <div className="cd-quick-features">
                <h3 className="cd-quick-title">Caractéristiques</h3>
                <div className="cd-features-grid-mini">
                  {car.features?.map((f, i) => (
                    <div key={i} className="cd-feature-mini">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8C9C7C" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Booking Cards ── */}
          <div className="cd-right">
            {/* Your Trip Card */}
            <div className="cd-trip-card">
              <h3 className="cd-card-title">Votre Voyage</h3>

              {/* Location Row */}
              <div className="cd-field-row">
                <div className="cd-field">
                  <label>Lieu de départ</label>
                  <div className="cd-field-box rounded">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    <span>{car.location}</span>
                  </div>
                </div>
                <div className="cd-field">
                  <label>Lieu de retour</label>
                  <div className="cd-field-box rounded">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    <span>{car.location}</span>
                  </div>
                </div>
              </div>

              {/* Date Row */}
              <div className="cd-field-row" style={{ gridTemplateColumns: '1fr', marginBottom: '16px' }}>
                <RangeDatePicker dateRange={dateRange} onChange={setDateRange} />
              </div>

              {/* Time Row */}
              <div className="cd-field-row" style={{ marginBottom: '16px' }}>
                <TimeSelect label="Heure de départ" value={pickupTime} onChange={setPickupTime} />
                <TimeSelect label="Heure de retour" value={returnTime} onChange={setReturnTime} />
              </div>
            </div>

            {/* Price Details Card */}
            <div className="cd-price-card">
              <h3 className="cd-card-title">Détails du Prix</h3>

              <div className="cd-price-line">
                <span>Location par jour</span>
                <span>{formatPrice(car.price)}</span>
              </div>

              <div className="cd-price-divider"></div>
              <div className="cd-price-line cd-total">
                <span>Montant Total</span>
                <span>{formatPrice(car.price * (calculateDays() > 0 ? calculateDays() : 1))}</span>
              </div>

              {durationError && (
                <div className="cd-duration-error">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                  <p>{durationError}</p>
                </div>
              )}

              <button className="cd-book-btn" onClick={handleBooking}>
                Réserver Maintenant
              </button>
            </div>
          </div>
        </div>

        {/* ═══ Confirmation Popup ═══ */}
        {showConfirmPopup && (
          <div className="cd-modal-overlay" onClick={() => setShowConfirmPopup(false)}>
            <div className="cd-confirm-modal" onClick={(e) => e.stopPropagation()}>

              {/* Modal Header */}
              <div className="cd-modal-header">
                <h3>Confirmer votre réservation</h3>
                <button className="cd-close-modal" onClick={() => setShowConfirmPopup(false)}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              {/* Modal Body */}
              <div className="cd-modal-body">

                {/* Car Preview */}
                <div className="cd-modal-car-preview">
                  <img src={images[0]} alt={car.name} className="cd-modal-car-img" />
                  <div className="cd-modal-car-info">
                    <h4>{car.name}</h4>
                    <span className="cd-modal-car-meta">{car.transmission} · {car.fuel} · {car.year}</span>
                    <span className="cd-modal-car-location">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                      {car.location}
                    </span>
                  </div>
                </div>

                {/* Timeline Dates */}
                <div className="cd-modal-timeline">
                  <div className="cd-timeline-item">
                    <div className="cd-timeline-dot depart"></div>
                    <div className="cd-timeline-content">
                      <span className="cd-timeline-label">Départ</span>
                      <span className="cd-timeline-value">{formatDateLabel(dateRange.startDate, pickupTime)}</span>
                    </div>
                  </div>
                  <div className="cd-timeline-line"></div>
                  <div className="cd-timeline-item">
                    <div className="cd-timeline-dot retour"></div>
                    <div className="cd-timeline-content">
                      <span className="cd-timeline-label">Retour</span>
                      <span className="cd-timeline-value">{formatDateLabel(dateRange.endDate, returnTime)}</span>
                    </div>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="cd-modal-price-summary">
                  <div className="cd-modal-price-row">
                    <span>{formatPrice(car.price)} × {calculateDays()} jours</span>
                    <span>{formatPrice(car.price * calculateDays())}</span>
                  </div>

                </div>
              </div>

              {/* Modal Footer */}
              <div className="cd-modal-footer">
                <button className="cd-modal-btn secondary" onClick={() => setShowConfirmPopup(false)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                  Modifier
                </button>
                <button className="cd-modal-btn primary" onClick={confirmReservation}>
                  Continuer la réservation
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ═══ About & Map Row ═══ */}
        <div className="cd-about-map-row">
          {/* À Propos (Left) */}
          <div className="cd-section cd-about-section">
            <h2 className="cd-section-title">À Propos</h2>
            <div className="cd-desc-card">
              <div className="cd-agency-header">
                <div className="cd-agency-title-group">
                  <strong className="cd-agency-name">Agence : {car.owner?.name || 'Rintigo Premium'}</strong>
                  <span className="cd-agency-since">Partenaire depuis {car.owner?.since || '2 ans'}</span>
                </div>
                <div className="cd-agency-badge-right">
                  <span className="cd-host-badge">✓ Agence Certifiée</span>
                </div>
              </div>

              <div className="cd-agency-details">
                <div className="cd-agency-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                  <span>Gérant: <strong>{car.owner?.manager || 'M. Alami'}</strong></span>
                </div>
              </div>

              <p className="cd-desc-text">{car.description}</p>
            </div>
          </div>

          {/* Localisation (Right) */}
          <div className="cd-section cd-map-section">
            <h2 className="cd-section-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              Localisation
            </h2>
            <div className="cd-map-card">
              <iframe
                title="Car Location"
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '16px', minHeight: '280px' }}
                loading="lazy"
              />
              <div className="cd-map-overlay">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#8C9C7C" stroke="#fff" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span>{car.location}, Maroc</span>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ Policies ═══ */}
        <div className="cd-section cd-policy-section">
          <h2 className="cd-section-title">Politique et Règles de l'agence</h2>
          <div className="cd-policy-list">
            <div className="cd-policy-item">
              <div className="cd-policy-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              </div>
              <div className="cd-policy-text">
                <strong>Horaires & Ponctualité</strong>
                <p>Les horaires de livraison et de retour doivent être respectés. Une tolérance de 1 heure est accordée.</p>
              </div>
            </div>

            <div className="cd-policy-item warning">
              <div className="cd-policy-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
              </div>
              <div className="cd-policy-text">
                <strong>Retards Importants</strong>
                <p>Tout retard dépassant 1 heure sera facturé comme une journée supplémentaire de location.</p>
              </div>
            </div>

            <div className="cd-policy-item">
              <div className="cd-policy-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 13.5h14V21H3z" /><path d="M17 13.5V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2v13.5a2.5 2.5 0 0 1-5 0" /><path d="M21 10.5h-4" /><path d="M3 10.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3V13H3v-2.5z" /></svg>
              </div>
              <div className="cd-policy-text">
                <strong>Politique de Carburant</strong>
                <p>Le véhicule doit être restitué avec le même niveau de carburant qu'au départ.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ Reviews & Comments ═══ */}
        <div className="cd-section">
          <h2 className="cd-section-title">Avis Clients</h2>

          {/* Leave a review */}
          <div className="cd-review-form">
            <h4>Laisser un Avis</h4>
            <div className="cd-star-picker">
              {[1, 2, 3, 4, 5].map(s => (
                <svg
                  key={s}
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill={s <= (hoverRating || userRating) ? '#FEC606' : '#e0e0e0'}
                  style={{ cursor: 'pointer', transition: 'transform 0.15s' }}
                  onMouseEnter={() => setHoverRating(s)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setUserRating(s)}
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
              {userRating > 0 && <span className="cd-rating-text">{userRating}/5</span>}
            </div>
            <form onSubmit={handleSubmitReview}>
              <textarea
                className="cd-comment-input"
                placeholder="Partagez votre expérience avec ce véhicule..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows={3}
              />
              <button type="submit" className="cd-submit-review" disabled={!userRating || !commentText.trim()}>
                Publier l'avis
              </button>
            </form>
          </div>

          {/* Review list */}
          <div className="cd-reviews-list">
            {car.reviews && car.reviews.length > 0 ? (
              car.reviews.map(review => (
                <div key={review._id} className="cd-review-item">
                  <div className="cd-review-header">
                    <div className="cd-review-avatar">
                      {review.user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="cd-review-meta">
                      <strong>{review.user?.name || 'Utilisateur'}</strong>
                      <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    {renderStars(review.rating)}
                  </div>
                  <p className="cd-review-text">{review.comment}</p>
                </div>
              ))
            ) : (
              <p className="no-reviews">Aucun avis pour le moment.</p>
            )}
          </div>
        </div>

      </div>

      {/* ═══ Gallery Modal ═══ */}
      {isGalleryModalOpen && (
        <div className="cd-gallery-modal">
          <div className="cd-gallery-overlay" onClick={() => setIsGalleryModalOpen(false)} />
          <div className="cd-gallery-content">
            <button className="cd-gallery-close" onClick={() => setIsGalleryModalOpen(false)}>
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
            <div className="cd-gallery-main">
              <button className="cd-gallery-nav prev" onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
              </button>
              <img src={images[currentImageIndex]} alt="Vue agrandie" className="cd-gallery-image" />
              <button className="cd-gallery-nav next" onClick={(e) => { e.stopPropagation(); handleNextImage(); }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
              </button>
            </div>
            <div className="cd-gallery-counter">{currentImageIndex + 1} / {images.length}</div>
            <div className="cd-gallery-thumbs">
              {images.map((img, idx) => (
                <img key={idx} src={img} alt={`Thumb ${idx + 1}`} className={`cd-thumb ${idx === currentImageIndex ? 'active' : ''}`} onClick={() => setCurrentImageIndex(idx)} />
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default CarDetail;
