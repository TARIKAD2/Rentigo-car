import { useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useCarById } from '../../hooks/useCars';
import { useBooking } from '../../hooks/useBooking';
import { formatPrice, calculateTotal } from '../../utils/formatPrice';
import { getDaysDiff } from '../../utils/formatDate';
import { validateDates } from '../../utils/validators';
import RangeDatePicker from '../../components/ui/SearchBar/RangeDatePicker';
import TimeSelect from '../../components/ui/SearchBar/TimeSelect';
import visaIcon from '../../assets/images/visa.svg';
import mastercardIcon from '../../assets/images/mastercard.svg';
import './Booking.css';

const MOROCCO_CITIES = [
  'Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir',
  'Meknès', 'Oujda', 'Kénitra', 'Tétouan', 'Safi', 'El Jadida',
  'Nador', 'Béni Mellal', 'Mohammedia', 'Essaouira'
];

const LICENSE_OPTIONS = [
  'Moins de 1 an', '1 - 2 ans', '2 - 5 ans', '5 - 10 ans', 'Plus de 10 ans'
];

function Booking() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { car, loading: carLoading } = useCarById(id);
  const { createBooking } = useBooking();

  const [pickupDate, setPickupDate] = useState(searchParams.get('pickup') || '');
  const [returnDate, setReturnDate] = useState(searchParams.get('return') || '');
  const [pickupTime, setPickupTime] = useState(searchParams.get('pickupTime') || '10:00');
  const [returnTime, setReturnTime] = useState(searchParams.get('returnTime') || '10:00');

  /* ── Billing form state ── */
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country] = useState('Maroc');
  const [city, setCity] = useState('');
  const [licenseAge, setLicenseAge] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('on-pickup');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptMarketing, setAcceptMarketing] = useState(false);
  const [rentalType, setRentalType] = useState('pickup'); // 'pickup' or 'delivery'
  const [deliveryAddress, setDeliveryAddress] = useState('');

  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showProcessing, setShowProcessing] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  /* ── Temp states for editing ── */
  const [tempDateRange, setTempDateRange] = useState({ startDate: null, endDate: null });
  const [tempPickupTime, setTempPickupTime] = useState(pickupTime);
  const [tempReturnTime, setTempReturnTime] = useState(returnTime);

  const [reservationCode] = useState(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'CH';
    for (let i = 0; i < 10; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  });
  const [confirmationCode] = useState(() => {
    return Math.floor(10000 + Math.random() * 90000) + 'mount' + Math.floor(100 + Math.random() * 900);
  });

  /* ── Custom Select Component ── */
  const CustomSelect = ({ value, onChange, options, placeholder, label }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div className="bk-custom-select-container">
        {label && <label className="bk-custom-select-label">{label}</label>}
        <div className={`bk-custom-select-trigger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span>{value || placeholder}</span>
          <svg className="bk-select-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
        {isOpen && (
          <div className="bk-custom-select-options">
            {options.map((opt) => (
              <div
                key={opt}
                className={`bk-custom-select-option ${value === opt ? 'selected' : ''}`}
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
              >
                {opt}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  if (carLoading) return (
    <div className="bk-page">
      <div className="bk-loading">
        <div className="bk-spinner"></div>
        <p>Chargement de votre réservation...</p>
      </div>
    </div>
  );

  if (!car) return (
    <div className="bk-page">
      <div className="bk-loading">
        <div className="bk-empty-icon">🚗</div>
        <h2>Véhicule introuvable</h2>
        <p>Le véhicule n'est plus disponible.</p>
        <button className="bk-back-btn" onClick={() => navigate('/cars')}>Retour à la flotte</button>
      </div>
    </div>
  );

  const days = getDaysDiff(pickupDate, returnDate);
  const subtotal = calculateTotal(car.price, days);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const formatDateShort = (dateStr, timeStr) => {
    if (!dateStr) return '—';
    const d = new Date(`${dateStr}T${timeStr}`);
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ` — ${timeStr}`;
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'RENTIGO10') {
      setPromoApplied(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
      setFormError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    if (!city) {
      setFormError('Veuillez sélectionner une ville de prise en charge.');
      return;
    }
    if (!licenseAge) {
      setFormError("Veuillez sélectionner l'ancienneté de votre permis.");
      return;
    }
    if (licenseAge === 'Moins de 1 an' || licenseAge === '1 - 2 ans') {
      setFormError("Nous sommes désolés, une ancienneté de permis de plus de 2 ans est requise pour louer un véhicule.");
      return;
    }
    if (!acceptTerms) {
      setFormError("Vous devez accepter les conditions générales d'utilisation.");
      return;
    }

    const err = validateDates(pickupDate, returnDate);
    if (err) { setFormError(err); return; }

    setFormError('');
    setSubmitting(true);
    setShowProcessing(true);
    try {
      await createBooking({
        carId: car.id || car._id,
        startDate: pickupDate,
        endDate: returnDate,
        firstName, lastName, email, phone, city, paymentMethod,
      });
      // Show processing animation for 3 seconds
      setTimeout(() => {
        setShowProcessing(false);
        setSubmitting(false);
        navigate('/booking-success', {
          state: {
            car, pickupDate, pickupTime, returnDate, returnTime,
            email, reservationCode, confirmationCode, days,
            subtotal, total
          }
        });
      }, 3000);
    } catch {
      setShowProcessing(false);
      setSubmitting(false);
      setFormError('La réservation a échoué. Veuillez réessayer.');
    }
  };

  const handleSaveEdit = () => {
    // Convert Date objects back to strings
    if (tempDateRange.startDate) setPickupDate(tempDateRange.startDate.toISOString().split('T')[0]);
    if (tempDateRange.endDate) setReturnDate(tempDateRange.endDate.toISOString().split('T')[0]);
    setPickupTime(tempPickupTime);
    setReturnTime(tempReturnTime);
    setIsEditModalOpen(false);
  };

  const handleOpenEdit = () => {
    setTempDateRange({
      startDate: pickupDate ? new Date(pickupDate) : null,
      endDate: returnDate ? new Date(returnDate) : null
    });
    setTempPickupTime(pickupTime);
    setTempReturnTime(returnTime);
    setIsEditModalOpen(true);
  };

  return (
    <div className="bk-page">

      {/* ═══ Top Navigation ═══ */}
      <div className="bk-topbar">
        <div className="bk-topbar-inner">
          <button className="bk-back-arrow" onClick={() => navigate(-1)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <div className="bk-topbar-text">
            <span className="bk-topbar-label">Facturation & Réservation</span>
            <span className="bk-topbar-car">{car.name}</span>
          </div>
          <div className="bk-topbar-steps">
            <span className="bk-step done">1</span>
            <span className="bk-step-line done"></span>
            <span className="bk-step active">2</span>
            <span className="bk-step-line"></span>
            <span className="bk-step">3</span>
          </div>
        </div>
      </div>

      {/* ═══ Main Content ═══ */}
        <div className="bk-container">
          <form className="bk-grid" onSubmit={handleSubmit}>

            {/* ══════ LEFT COLUMN: Car Details + Price ══════ */}
            <div className="bk-left">

              {/* Car Card */}
              <div className="bk-car-card">
                <span className="bk-card-label">Détails de la Voiture</span>
                <h2 className="bk-car-name">{car.name}</h2>
                <p className="bk-car-location">{car.location}</p>
                <div className="bk-car-img-wrapper">
                  <img src={car.image} alt={car.name} className="bk-car-img" />
                </div>

              </div>

              {/* Price Breakdown */}
              <div className="bk-price-card">
                <div className="bk-price-row">
                  <span>Location de voiture</span>
                  <span className="bk-price-value">{formatPrice(subtotal)}</span>
                </div>

                {rentalType === 'delivery' && (
                  <div className="bk-price-row delivery-fee animated">
                    <span>Frais de livraison</span>
                    <span className="bk-free-badge">GRATUIT</span>
                  </div>
                )}

                {/* Promo Code */}
                <div className="bk-promo-section">
                  <p className="bk-promo-label">Vous avez un code promo ?</p>
                  <div className="bk-promo-row">
                    <input
                      type="text"
                      placeholder="Saisissez votre code"
                      value={promoCode}
                      onChange={(e) => { setPromoCode(e.target.value); setPromoApplied(false); }}
                      className="bk-promo-input"
                    />
                    <button type="button" className="bk-promo-btn" onClick={handleApplyPromo}>
                      Appliquer
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="bk-promo-success">✓ Code appliqué ! -10% de réduction</p>
                  )}
                </div>

                {discount > 0 && (
                  <div className="bk-price-row discount">
                    <span>Réduction promo</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}

                <div className="bk-price-divider"></div>
                <div className="bk-price-row total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Lieu et Heure */}
              <div className="bk-schedule-card">
                <div className="bk-schedule-header">
                  <div className="bk-schedule-title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8C9C7C" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    Lieu et Heure
                  </div>
                  <button type="button" className="bk-modify-link" onClick={handleOpenEdit}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                    Modifier
                  </button>
                </div>

                <div className="bk-schedule-body">
                  <div className="bk-schedule-row">
                    <span className="bk-schedule-label">Type de Location</span>
                    <span className="bk-schedule-value accent">
                      {rentalType === 'pickup' ? 'Récupération' : 'Livraison'}
                    </span>
                  </div>
                  <div className="bk-schedule-row">
                    <span className="bk-schedule-label">Lieu et Heure de Récupération</span>
                    <span className="bk-schedule-date">{formatDateShort(pickupDate, pickupTime)}</span>
                  </div>
                  <div className="bk-schedule-row">
                    <span className="bk-schedule-label">Lieu et Heure de Retour</span>
                    <span className="bk-schedule-date">{formatDateShort(returnDate, returnTime)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ══════ RIGHT COLUMN: Billing + Payment ══════ */}
            <div className="bk-right">



              {/* Billing Information */}
              <div className="bk-billing-card">
                <h3 className="bk-section-title">
                  <span className="bk-title-icon green">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="2" width="14" height="14" rx="2" ry="2" /><path d="M4 8v12a2 2 0 0 0 2 2h12" /><line x1="15" y1="5" x2="15" y2="13" /><line x1="11" y1="9" x2="19" y2="9" /></svg>
                  </span>
                  Informations de Facturation
                </h3>

                <div className="bk-form-grid three">
                  <div className="bk-field">
                    <label>Prénom du Conducteur <span className="req">*</span></label>
                    <input type="text" placeholder="Prénom" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                  </div>
                  <div className="bk-field">
                    <label>Nom du Conducteur <span className="req">*</span></label>
                    <input type="text" placeholder="Entrez le nom de famille" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                  </div>
                  <div className="bk-field">
                    <label>Numéro de téléphone <span className="req">*</span></label>
                    <div className="bk-phone-group">
                      <span className="bk-phone-prefix">MA +212</span>
                      <input type="tel" placeholder="612 345 678" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                  </div>
                </div>

                <div className="bk-form-grid three">
                  <div className="bk-field">
                    <label>Email <span className="req">*</span></label>
                    <input type="email" placeholder="votre@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="bk-field">
                    <label>Pays <span className="req">*</span></label>
                    <div className="bk-select-wrapper">
                      <select value={country} disabled>
                        <option>Maroc</option>
                      </select>
                    </div>
                  </div>
                  <div className="bk-field">
                    <label>Ville de prise en charge <span className="req">*</span></label>
                    <div className="bk-select-wrapper">
                      <select value={city} onChange={(e) => setCity(e.target.value)} required>
                        <option value="">Sélectionner une ville</option>
                        {MOROCCO_CITIES.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bk-form-grid one">
                  <div className="bk-field">
                    <label>Ancienneté du permis de conduire <span className="req">*</span></label>
                    <div className="bk-select-wrapper">
                      <select value={licenseAge} onChange={(e) => setLicenseAge(e.target.value)} required>
                        <option value="">Sélectionner l'ancienneté</option>
                        {LICENSE_OPTIONS.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Terms */}
                <div className="bk-terms">
                  <label className="bk-checkbox-row">
                    <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
                    <span>J'ai lu et j'accepte les <a href="/terms">Conditions Générales d'Utilisation</a> pour la Location de Véhicule et la <a href="/privacy">Politique de Confidentialité</a>.</span>
                  </label>
                  <label className="bk-checkbox-row marketing">
                    <input type="checkbox" checked={acceptMarketing} onChange={(e) => setAcceptMarketing(e.target.checked)} />
                    <span>Oui, je donne mon consentement pour recevoir des informations et des offres personnalisées de <strong>Rentigo</strong>. Voir notre <a href="/privacy">Politique de Confidentialité</a>.</span>
                  </label>
                </div>
              </div>

              {/* Type de Location Section */}
              <div className="bk-rental-type-card">
                <h3 className="bk-section-title">
                  <span className="bk-title-icon green">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                      <line x1="9" y1="3" x2="9" y2="18" />
                      <line x1="15" y1="6" x2="15" y2="21" />
                    </svg>
                  </span>
                  Type de Location
                </h3>

                <div className="bk-type-options">
                  <div
                    className={`bk-type-option ${rentalType === 'pickup' ? 'active' : ''}`}
                    onClick={() => setRentalType('pickup')}
                  >
                    <div className="bk-type-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18" />
                        <path d="M4 21V10h16v11" />
                        <path d="M2 10l10-7 10 7" />
                        <path d="M10 21v-4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v4" />
                      </svg>
                    </div>
                    <div className="bk-type-info">
                      <strong>Récupération</strong>
                      <span>Récupérez la voiture à l'agence</span>
                    </div>
                  </div>

                  <div
                    className={`bk-type-option ${rentalType === 'delivery' ? 'active' : ''}`}
                    onClick={() => setRentalType('delivery')}
                  >
                    <div className="bk-type-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div className="bk-type-info">
                      <strong>Livraison</strong>
                      <span>Nous livrons la voiture à l'adresse</span>
                    </div>
                  </div>
                </div>

                {rentalType === 'delivery' && (
                  <div className="bk-delivery-fields animated">
                    <div className="bk-field">
                      <label>Adresse de livraison <span className="req">*</span></label>
                      <input
                        type="text"
                        placeholder="Entrez l'adresse complète de livraison"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                      />
                    </div>

                    <div className="bk-delivery-notice">
                      <div className="bk-notice-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="12" y1="16" x2="12" y2="12"></line>
                          <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                      </div>
                      <div className="bk-notice-text">
                        <strong>Zone de livraison</strong>
                        <p>La livraison est limitée à: <strong>{car.location} - Aéroport</strong></p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="bk-payment-card">
                <h3 className="bk-section-title">
                  <span className="bk-title-icon green">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                      <path d="M12 18V6" />
                    </svg>
                  </span>
                  Sélectionner le type de paiement
                </h3>

                <div className="bk-payment-options">
                  <label className={`bk-payment-option card-disabled ${paymentMethod === 'card' ? 'active' : ''}`}>
                    <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} disabled />
                    <div className="bk-payment-content">
                      <div className="bk-payment-main">
                        <div className="bk-payment-icon">
                          <svg style={{ filter: 'blur(1px)' }} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></svg>
                        </div>
                        <div className="bk-payment-info">
                          <span className="bk-payment-name">Carte de crédit ou de débit</span>
                          <p className="bk-payment-desc">Paiement sécurisé par carte bancaire</p>
                          <div className="bk-payment-sub-icons">
                            <img src={visaIcon} alt="Visa" className="bk-card-logo" />
                            <img src={mastercardIcon} alt="Mastercard" className="bk-card-logo" />
                          </div>
                        </div>
                      </div>
                      <span className="bk-payment-status-tag">Bientôt Disponible</span>
                    </div>
                  </label>

                  <label className={`bk-payment-option ${paymentMethod === 'on-pickup' ? 'active' : ''}`}>
                    <input type="radio" name="payment" value="on-pickup" checked={paymentMethod === 'on-pickup'} onChange={(e) => setPaymentMethod(e.target.value)} />
                    <div className="bk-payment-content">
                      <div className="bk-payment-main">
                        <div className="bk-payment-icon">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <rect width="20" height="12" x="2" y="6" rx="2" />
                            <circle cx="12" cy="12" r="2" />
                            <path d="M6 12h.01M18 12h.01" />
                          </svg>
                        </div>
                        <div className="bk-payment-info">
                          <span className="bk-payment-name">Paiement à la récupération</span>
                          <p className="bk-payment-desc">Payez à l'agence lors de la remise des clés</p>
                        </div>
                      </div>
                    </div>
                  </label>
                </div>

                {paymentMethod === 'on-pickup' && (
                  <div className="bk-payment-warning">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b7791f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                    <div>
                      <strong>Avis Important (Paiement à la Livraison)</strong>
                      <p>Les réservations en espèces ne sont pas sécurisées — les agences peuvent annuler si quelqu'un paie en ligne en premier. Confirmez instantanément en payant en ligne.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Error Message */}
              {formError && (
                <div className="bk-form-error">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                  {formError}
                </div>
              )}

              {/* Action Buttons */}
              <div className="bk-actions">

                <button
                  type="submit"
                  className={`bk-action-btn primary ${submitting ? 'loading' : ''}`}
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <div className="bk-btn-spinner"></div>
                      Traitement...
                    </>
                  ) : (
                    'Confirmer la Réservation'
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

      {/* ═══ Processing Overlay ═══ */}
      {showProcessing && (
        <div className="bk-modal-overlay">
          <div className="bk-processing-modal">
            <div className="bk-processing-road">
              <div className="bk-processing-car-icon">
                <svg width="56" height="32" viewBox="0 0 60 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M51.5 11.5L46.5 4.5H23L15 8H5C2.5 8 1 10 1 12.5V16.5H5.5C5.5 19 7.5 21 10 21C12.5 21 14.5 19 14.5 16.5H41.5C41.5 19 43.5 21 46 21C48.5 21 50.5 19 50.5 16.5H57C58.5 16.5 59 15.5 59 14V13.5L51.5 11.5Z" fill="#0b5e36" />
                  <path d="M24 5.5L18 8.5H29.5V5.5H24Z" fill="#fff" />
                  <path d="M31.5 5.5V8.5H43L40 5.5H31.5Z" fill="#fff" />
                </svg>
              </div>
              <div className="bk-processing-track">
                <div className="bk-processing-progress"></div>
              </div>
            </div>
            <h3>Confirmation en cours...</h3>
            <p>Veuillez patienter pendant que nous finalisons votre réservation.</p>
          </div>
        </div>
      )}

      {/* Success view removed - now redirects to /booking-success */}

      {/* ═══ Edit Schedule Modal ═══ */}
      {isEditModalOpen && (
        <div className="bk-modal-overlay premium-loading">
          <div className="bk-edit-modal">
            <div className="bk-edit-header">
              <h3>Modifier Lieu et Heure</h3>
              <button className="bk-edit-close" onClick={() => setIsEditModalOpen(false)}>×</button>
            </div>

            <div className="bk-edit-body">
              <div className="bk-edit-row full">
                <RangeDatePicker
                  dateRange={tempDateRange}
                  onChange={setTempDateRange}
                />
              </div>

              <div className="bk-edit-row">
                <TimeSelect
                  label="Heure de départ"
                  value={tempPickupTime}
                  onChange={setTempPickupTime}
                />
                <TimeSelect
                  label="Heure de retour"
                  value={tempReturnTime}
                  onChange={setTempReturnTime}
                />
              </div>
            </div>

            <div className="bk-edit-footer">
              <button className="bk-edit-btn secondary" onClick={() => setIsEditModalOpen(false)}>Annuler</button>
              <button className="bk-edit-btn primary" onClick={handleSaveEdit}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Booking;
