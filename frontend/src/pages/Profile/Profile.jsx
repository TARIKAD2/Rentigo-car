import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Profile.css';

const FAQ_ITEMS = [
  { q: 'Quels documents sont requis ?', a: "Carte d'identité ou passeport, permis de conduire valide et carte bancaire au nom du conducteur (ou dépôt en espèces si l'agence l'autorise)." },
  { q: 'Le dépôt de garantie est-il débité ?', a: "Généralement, il est pré-autorisé (bloqué) et libéré après le retour si aucun dommage/contravention n'est constaté." },
  { q: 'Kilométrage et carburant', a: "Sauf mention contraire : kilométrage illimité et restitution avec le même niveau de carburant." },
  { q: 'Assurance et franchise', a: "Couverture de base fournie par l'agence. Une franchise peut s'appliquer. Des options pour réduire la franchise peuvent être proposées." },
  { q: 'Annulation', a: "Selon la politique de l'agence (souvent gratuite jusqu'à 24-48h). Les conditions exactes s'affichent avant paiement." },
  { q: 'Conducteur additionnel', a: "Souvent possible avec permis valide ; peut entraîner des frais." },
  { q: 'Livraison et reprise', a: "Souvent disponible (aéroport, hôtel, domicile). Indiquez l'adresse pendant la réservation pour voir disponibilités et frais." },
  { q: 'Modes de paiement', a: "Espèces, carte bancaire ou en ligne (selon l'agence). Frais de service affichés clairement." },
  { q: 'Âge minimum', a: "En général 21 ans (variable selon modèle/agence)." }
];

function Profile() {
  const { user, updateProfile } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [formData, setFormData] = useState({
    birthDate: '',
    phone: '',
    image: null
  });

  const handleOpenModal = () => {
    setFormData({
      birthDate: user?.birthDate || '',
      phone: user?.phone || '',
      image: user?.image || null
    });
    setIsEditModalOpen(true);
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, image: imageUrl });
    }
  };

  const handleRemoveImage = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setFormData({ ...formData, image: null });
  };

  const handleSave = async () => {
    try {
      if (updateProfile) {
        await updateProfile({
          phone: formData.phone,
          birthDate: formData.birthDate,
          image: formData.image
        });
      }
      setIsEditModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return null;

  return (
    <div className="prf-page-new">
      <div className="prf-container-new">

        {/* LEFT COLUMN: SIDEBAR */}
        <div className="prf-sidebar-new">

          {/* Help Block */}
          <div className="prf-help-block">
            <h3>Besoin d'aide ?</h3>
            <p>Notre équipe vous accompagne 7j/7 pour toute question sur une réservation.</p>
            <button className="prf-btn-call">Appeler +212 707 574 373</button>
            <button className="prf-btn-wa">WhatsApp +212 707 574 373</button>
            <div className="prf-support-footer">
              <div className="prf-icon-check">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <span>Support fiable et transparent</span>
            </div>
          </div>

          {/* FAQ Block */}
          <div className="prf-faq-block">
            <h3>Questions fréquentes</h3>
            <ul className="prf-faq-list">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = expandedFaq === index;
                return (
                  <li key={index} className={`prf-faq-item ${isOpen ? 'open' : ''}`}>
                    <div
                      className="prf-faq-question"
                      onClick={() => setExpandedFaq(isOpen ? null : index)}
                    >
                      {item.q}
                    </div>
                    {isOpen && (
                      <div className="prf-faq-answer">
                        {item.a}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

        </div>

        {/* RIGHT COLUMN: MAIN CONTENT */}
        <div className="prf-main-new">

          <div className="prf-main-header">
            <h1>À propos de moi</h1>
            <button className="prf-edit-btn" onClick={handleOpenModal}>Modifier</button>
          </div>

          {/* Profile Card */}
          <div className="prf-profile-card">
            <div className="prf-card-top">
              <div className="prf-avatar-section">
                <div className="prf-avatar-wrapper">
                  {user.image ? (
                    <img src={user.image} alt="Profile" className="prf-avatar-img" />
                  ) : (
                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=0b5e36&color=fff`} alt="Profile" className="prf-avatar-img" />
                  )}
                  <div className="prf-avatar-badge">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                </div>
                <div className="prf-user-info">
                  <h2>{user.name || 'Jalal El Hamri'}</h2>
                  <p>Morocco</p>
                </div>
              </div>

              <div className="prf-stats-section">
                <div className="prf-stat">
                  <span className="prf-stat-val">3</span>
                  <span className="prf-stat-lbl">Réservations</span>
                </div>
                <div className="prf-stat-divider"></div>
                <div className="prf-stat">
                  <span className="prf-stat-val">0</span>
                  <span className="prf-stat-lbl">Avis</span>
                </div>
                <div className="prf-stat-divider"></div>
                <div className="prf-stat">
                  <span className="prf-stat-val">1</span>
                  <span className="prf-stat-lbl">Mois sur Rentigo</span>
                </div>
              </div>
            </div>

            <div className="prf-card-actions">
              <Link to="/landlord" className="prf-action-btn btn-dark-green">Devenir Partenaire</Link>
              <Link to="/cars" className="prf-action-btn btn-outline-blue">Explorer les voitures</Link>
              <Link to="/my-bookings" className="prf-action-btn btn-outline-blue">Historique des reservations</Link>
            </div>
          </div>

          {/* Language Block */}
          <div className="prf-lang-block">
            <div className="prf-icon-check-circle">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <span>Langue</span>
          </div>

        </div>
      </div>

      {/* MODAL */}
      {isEditModalOpen && (
        <div className="prf-modal-overlay">
          <div className="prf-modal-content">
            <div className="prf-modal-header">
              <h2>Modifier Le Profil</h2>
              <button className="prf-modal-close" onClick={() => setIsEditModalOpen(false)}>×</button>
            </div>

            <div className="prf-modal-body">
              <div className="prf-form-group">
                <label>Photo de profil</label>
                <div className="prf-upload-area" onClick={() => document.getElementById('profile-upload').click()} style={{ cursor: 'pointer' }}>
                  <input 
                    type="file" 
                    id="profile-upload" 
                    hidden 
                    accept="image/png, image/jpeg" 
                    onChange={handleImageChange} 
                  />
                  {formData.image ? (
                    <>
                      <button className="prf-upload-remove" onClick={handleRemoveImage}>×</button>
                      <img src={formData.image} alt="Upload Preview" className="prf-upload-preview" />
                    </>
                  ) : (
                    <div className="prf-upload-preview" style={{ background: '#e6f4ea', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0b5e36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                    </div>
                  )}
                  <p className="prf-upload-text">Cliquez pour télécharger ou glissez-déposez</p>
                  <p className="prf-upload-hint">PNG, JPG jusqu'à 5 Mo</p>
                </div>
              </div>

              <div className="prf-form-group">
                <label>Date de naissance</label>
                <input
                  type="text"
                  placeholder="Select your date of birth"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                />
              </div>

              <div className="prf-form-group">
                <label>Numéro de téléphone</label>
                <input
                  type="text"
                  placeholder="+212 XXXXXXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="prf-modal-footer">
              <button className="prf-btn-cancel" onClick={() => setIsEditModalOpen(false)}>Annuler</button>
              <button className="prf-btn-save" onClick={handleSave}>Enregistrer les modifications</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
