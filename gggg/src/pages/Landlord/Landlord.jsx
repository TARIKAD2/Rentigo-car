import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import './Landlord.css';
import inscriptionImg from '../../assets/images/inscription.png';
import workingImg from '../../assets/images/working.png';
import contractImg from '../../assets/images/contract.png';

const moroccoLocations = {
  "Casablanca": ["Maarif", "Anfa", "Sidi Maarouf", "Ain Diab", "Bourgogne"],
  "Rabat": ["Agdal", "Hassan", "Hay Riad", "Souissi", "Océan"],
  "Marrakech": ["Gueliz", "Médina", "Palmeraie", "Hivernage"],
  "Tanger": ["Centre Ville", "Malabata", "Val Fleuri", "Boubana"],
  "Agadir": ["Founty", "Talborjt", "Sonaba", "Marina"]
};

function CustomSelect({ options, value, onChange, placeholder, disabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`ll-custom-select ${disabled ? 'disabled' : ''}`} ref={ref}>
      <div 
        className={`ll-custom-select-trigger ${isOpen ? 'open' : ''} ${!value ? 'empty' : ''}`} 
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span>{value || placeholder}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0)' }}>
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
      {isOpen && (
        <div className="ll-custom-select-dropdown">
          {options.map((opt) => (
            <div 
              key={opt} 
              className={`ll-custom-select-option ${value === opt ? 'selected' : ''}`}
              onClick={() => { onChange(opt); setIsOpen(false); }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Landlord() {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedAgency, setSelectedAgency] = useState("");
  const [phones, setPhones] = useState([""]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);


  const handleAddPhone = () => {
    setPhones([...phones, ""]);
  };

  const handleRemovePhone = (index) => {
    const newPhones = [...phones];
    newPhones.splice(index, 1);
    setPhones(newPhones);
  };

  const handlePhoneChange = (index, value) => {
    const newPhones = [...phones];
    newPhones[index] = value;
    setPhones(newPhones);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsSubmitting(false);
    setShowSuccess(true);
    // Hide success after 3 seconds and close modal
    setTimeout(() => {
      setShowSuccess(false);
      setIsModalOpen(false);
    }, 3000);
  };

  return (
    <div className="landlord-page">
      <div className="landlord-container">
        {/* Left Side */}
        <div className="landlord-left">
          <h1>Il est facile de<br /><span>commencer sur Rintigo</span></h1>
        </div>

        {/* Right Side */}
        <div className="landlord-right">
          <div className="ll-step">
            <div className="ll-step-content">
              <h3>Inscrivez-vous</h3>
              <p>Indiquez les informations de votre agence (nom, localisation). Notre équipe examinera ensuite votre demande.</p>
            </div>
            <div className="ll-step-img-box">
              <img src={inscriptionImg} alt="Inscrivez-vous" />
            </div>
          </div>

          <div className="ll-step">
            <div className="ll-step-content">
              <h3>Ajoutez vos voitures (après validation)</h3>
              <p>Renseignez la marque, le prix et les règles applicables pour chaque véhicule.</p>
            </div>
            <div className="ll-step-img-box">
              <img src={workingImg} alt="Ajoutez" />
            </div>
          </div>

          <div className="ll-step">
            <div className="ll-step-content">
              <h3>Finalisez</h3>
              <p>Une fois publiées, vos annonces peuvent commencer à recevoir et gérer des réservations.</p>
            </div>
            <div className="ll-step-img-box">
              <img src={contractImg} alt="Finalisez" />
            </div>
          </div>
        </div>
      </div>

      <div className="landlord-bottom-bar">
        <button className="ll-start-btn" onClick={() => setIsModalOpen(true)}>Commencer</button>
      </div>

      {isModalOpen && (
        <div className="ll-modal-overlay">
          <div className="ll-modal-card-new">
            <div className="ll-modal-header-new">
              <h2>Merci de bien vouloir remplir ce formulaire !</h2>
              <button className="ll-modal-close" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            
            <div className="ll-modal-body-new">
              <div className="ll-form-grid-new">
                
                {/* Row 1 */}
                <input type="text" className="ll-input-new" placeholder="Nom commercial de l'agence" />
                <input type="text" className="ll-input-new" placeholder="Nom et prénom" defaultValue={user?.name || ""} />
                
                {/* Row 2 */}
                <input type="email" className="ll-input-new" placeholder="Adresse mail" defaultValue={user?.email || ""} />
                
                <div className="ll-phones-container">
                  {phones.map((phone, idx) => (
                    <div className="ll-input-with-btn" key={idx}>
                      <input 
                        type="text" 
                        className="ll-input-new" 
                        placeholder={idx === 0 ? "Votre numéro de téléphon" : "Numéro supplémentaire"} 
                        value={phone}
                        onChange={(e) => handlePhoneChange(idx, e.target.value)}
                      />
                      {idx === 0 ? (
                        <button className="ll-plus-btn" onClick={handleAddPhone} type="button">+</button>
                      ) : (
                        <button className="ll-plus-btn" onClick={() => handleRemovePhone(idx)} type="button">-</button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Row 3 */}
                <input type="text" className="ll-input-new" placeholder="Taille de votre flotte" />
                <div className="ll-upload-btn-new" onClick={() => document.getElementById('ll-file-upload').click()}>
                  <input type="file" id="ll-file-upload" hidden accept="image/*" />
                  <span className="ll-upload-icon">📷</span>
                  <span className="ll-upload-text">Upload manager photo</span>
                </div>

                {/* Row 4 */}
                <div className="ll-select-wrapper-new">
                  <CustomSelect 
                    placeholder="Sélectionnez une ville"
                    value={selectedCity}
                    options={Object.keys(moroccoLocations)}
                    onChange={(val) => {
                      setSelectedCity(val);
                      setSelectedZone("");
                    }}
                  />
                </div>
                <div className="ll-select-wrapper-new">
                  <CustomSelect 
                    placeholder="Sélectionnez la zone"
                    value={selectedZone}
                    options={selectedCity ? moroccoLocations[selectedCity] : []}
                    onChange={(val) => setSelectedZone(val)}
                    disabled={!selectedCity}
                  />
                </div>

                {/* Row 5 */}
                <input type="text" className="ll-input-new" placeholder="Votre Adresse complète" />
                <div className="ll-select-wrapper-new">
                  <CustomSelect 
                    placeholder="Sélectionnez le type d'agence"
                    value={selectedAgency}
                    options={["Cars Agency", "Moto Agency", "Utilitaires"]}
                    onChange={(val) => setSelectedAgency(val)}
                  />
                </div>

              </div>

              <div className="ll-documents-section">
                <p className="ll-doc-intro">Veuillez joindre les documents requis ci-dessous :</p>
                <div className="ll-doc-grid">
                  <div className="ll-doc-item" onClick={() => document.getElementById('doc-1').click()}>
                    <input type="file" id="doc-1" hidden />
                    <svg className="ll-doc-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
                    <span>Copie du Registre de Commerce.</span>
                  </div>
                  <div className="ll-doc-item" onClick={() => document.getElementById('doc-2').click()}>
                    <input type="file" id="doc-2" hidden />
                    <svg className="ll-doc-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
                    <span>Certificat d'existence.</span>
                  </div>
                  <div className="ll-doc-item" onClick={() => document.getElementById('doc-3').click()}>
                    <input type="file" id="doc-3" hidden />
                    <svg className="ll-doc-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
                    <span>Attestation d'immatriculation fiscale (NIF)</span>
                  </div>
                  <div className="ll-doc-item" onClick={() => document.getElementById('doc-4').click()}>
                    <input type="file" id="doc-4" hidden />
                    <svg className="ll-doc-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
                    <span>Signature du contrat Rintigo.</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="ll-modal-footer-new">
              <button className="ll-submit-btn-new" onClick={handleSubmit}>Envoyer</button>
            </div>

            {isSubmitting && (
              <div className="ll-loading-overlay">
                <div className="ll-loading-content">
                  <div className="ll-spinner"></div>
                  <p>Traitement de votre demande...</p>
                  <span>Veuillez patienter quelques instants</span>
                </div>
              </div>
            )}

            {showSuccess && (
              <div className="ll-success-overlay">
                <div className="ll-success-content">
                  <div className="ll-success-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <h3>Demande envoyée !</h3>
                  <p>Votre demande a été transmise avec succès. Notre équipe vous contactera très prochainement.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Landlord;
