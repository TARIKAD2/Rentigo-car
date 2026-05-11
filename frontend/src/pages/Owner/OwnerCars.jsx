import React, { useState, useEffect } from 'react';
import { getOwnerCars } from '../../services/owner.service';
import { updateCar, deleteCar, createCar } from '../../services/cars.service';
import { Trash2, Edit, Plus, X } from 'lucide-react';
import './OwnerCars.css';

const OwnerCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState({
    brand: '', model: '', year: new Date().getFullYear(),
    pricePerDay: '', category: 'Economic', fuelType: 'Gasoline',
    transmission: 'Manual', seats: 5, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bd?q=80&w=800',
    description: '', location: 'Casablanca', available: true
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const data = await getOwnerCars();
      setCars(data);
    } catch (error) {
      console.error('Failed to fetch cars', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (car = null) => {
    if (car) {
      setEditingCar(car);
      setFormData({ ...car });
    } else {
      setEditingCar(null);
      setFormData({
        brand: '', model: '', year: new Date().getFullYear(),
        pricePerDay: '', category: 'Economic', fuelType: 'Gasoline',
        transmission: 'Manual', seats: 5, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bd?q=80&w=800',
        description: '', location: 'Casablanca', available: true
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let dataToSubmit = formData;
      
      // If there is a new image file, create FormData
      if (formData.imageFile) {
        dataToSubmit = new FormData();
        Object.keys(formData).forEach(key => {
          if (key === 'imageFile') {
            dataToSubmit.append('image', formData.imageFile);
          } else if (key !== 'image') {
            dataToSubmit.append(key, formData[key]);
          }
        });
      }

      if (editingCar) {
        await updateCar(editingCar._id, dataToSubmit);
      } else {
        await createCar(dataToSubmit);
      }
      setShowModal(false);
      fetchCars();
    } catch (error) {
      alert('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Voulez-vous supprimer cette voiture ?')) {
      try {
        await deleteCar(id);
        setCars(cars.filter(c => c._id !== id));
      } catch (error) {
        alert('Échec de la suppression');
      }
    }
  };

  const toggleAvailability = async (id, currentStatus) => {
    try {
      await updateCar(id, { available: !currentStatus });
      setCars(cars.map(c => c._id === id ? { ...c, available: !currentStatus } : c));
    } catch (error) {
      alert('Échec de la mise à jour');
    }
  };

  if (loading) return <div className="owner-loading">Chargement de mes voitures...</div>;

  return (
    <div className="owner-page">
      <div className="owner-page-header">
        <h1>Mes Voitures</h1>
        <button className="ow-add-btn" onClick={() => handleOpenModal()}>
          <Plus size={20} />
          <span>Ajouter une voiture</span>
        </button>
      </div>

      <div className="ow-table-container">
        <table className="ow-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Détails</th>
              <th>Catégorie</th>
              <th>Prix/Jour</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map(car => (
              <tr key={car._id}>
                <td><img src={car.image?.startsWith('http') ? car.image : `http://localhost:5000${car.image}`} alt="" className="ow-table-img" /></td>
                <td>
                  <strong>{car.brand} {car.model}</strong>
                  <div className="ow-small-text">{car.year} | {car.fuelType}</div>
                </td>
                <td>{car.category}</td>
                <td>{car.pricePerDay} DH</td>
                <td>
                  <button 
                    onClick={() => toggleAvailability(car._id, car.available)}
                    className={`ow-status-btn ${car.available ? 'active' : 'inactive'}`}
                  >
                    {car.available ? 'Disponible' : 'Indisponible'}
                  </button>
                </td>
                <td>
                  <div className="ow-actions">
                    <button className="ow-action-btn edit" onClick={() => handleOpenModal(car)}><Edit size={16} /></button>
                    <button onClick={() => handleDelete(car._id)} className="ow-action-btn delete"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="admin-modal">
            <div className="modal-header">
              <h2>{editingCar ? 'Modifier la voiture' : 'Ajouter une voiture'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Marque</label>
                  <input type="text" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Modèle</label>
                  <input type="text" value={formData.model} onChange={(e) => setFormData({...formData, model: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Année</label>
                  <input type="number" value={formData.year} onChange={(e) => setFormData({...formData, year: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Prix par jour (DH)</label>
                  <input type="number" value={formData.pricePerDay} onChange={(e) => setFormData({...formData, pricePerDay: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Ville</label>
                  <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} required />
                </div>
              </div>
              <div className="form-group">
                <label>Image de la voiture</label>
                <input 
                  type="file" 
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setFormData({ 
                        ...formData, 
                        imageFile: file,
                        image: URL.createObjectURL(file) 
                      });
                    }
                  }} 
                />
                {formData.image && <img src={formData.image.startsWith('http') || formData.image.startsWith('blob:') ? formData.image : `http://localhost:5000${formData.image}`} alt="Preview" style={{ width: '100px', marginTop: '10px', borderRadius: '8px' }} />}
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-form-btn" onClick={() => setShowModal(false)}>Annuler</button>
                <button type="submit" className="submit-form-btn">{editingCar ? 'Mettre à jour' : 'Ajouter'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerCars;
