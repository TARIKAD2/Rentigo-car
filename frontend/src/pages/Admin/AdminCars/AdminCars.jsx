import React, { useState, useEffect } from 'react';
import { getAllCars, deleteCar, updateCar, createCar } from '../../../services/cars.service';
import { Trash2, Edit, Plus, Check, X, Car } from 'lucide-react';
import './AdminCars.css';

const AdminCars = () => {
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
      const data = await getAllCars();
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
      if (editingCar) {
        await updateCar(editingCar._id, formData);
      } else {
        await createCar(formData);
      }
      setShowModal(false);
      fetchCars();
    } catch (error) {
      alert('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette voiture ?')) {
      try {
        await deleteCar(id);
        setCars(cars.filter(car => car._id !== id));
      } catch (error) {
        alert('Échec de la suppression');
      }
    }
  };

  const toggleAvailability = async (id, currentStatus) => {
    try {
      await updateCar(id, { available: !currentStatus });
      setCars(cars.map(car => car._id === id ? { ...car, available: !currentStatus } : car));
    } catch (error) {
      alert('Échec de la mise à jour');
    }
  };

  if (loading) return <div className="admin-loading">Chargement...</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Gérer les voitures</h1>
        <button className="add-btn" onClick={() => handleOpenModal()}>
          <Plus size={20} />
          <span>Ajouter une voiture</span>
        </button>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Marque & Modèle</th>
              <th>Catégorie</th>
              <th>Prix/Jour</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map(car => (
              <tr key={car._id}>
                <td>
                  <img src={car.image} alt={car.brand} className="admin-table-img" />
                </td>
                <td>
                  <div className="car-info-cell">
                    <strong>{car.brand}</strong>
                    <span>{car.model} ({car.year})</span>
                  </div>
                </td>
                <td>{car.category}</td>
                <td>{car.pricePerDay} DH</td>
                <td>
                  <button 
                    onClick={() => toggleAvailability(car._id, car.available)}
                    className={`status-badge ${car.available ? 'available' : 'unavailable'}`}
                  >
                    {car.available ? 'Disponible' : 'Indisponible'}
                  </button>
                </td>
                <td>
                  <div className="admin-actions">
                    <button className="action-btn edit-btn" onClick={() => handleOpenModal(car)}><Edit size={18} /></button>
                    <button onClick={() => handleDelete(car._id)} className="action-btn delete-btn"><Trash2 size={18} /></button>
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
                  <input type="text" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} required placeholder="Ex: Dacia" />
                </div>
                <div className="form-group">
                  <label>Modèle</label>
                  <input type="text" value={formData.model} onChange={(e) => setFormData({...formData, model: e.target.value})} required placeholder="Ex: Logan" />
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
                  <label>Catégorie</label>
                  <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                    <option value="Economic">Économique</option>
                    <option value="Luxury">Luxe</option>
                    <option value="SUV">SUV</option>
                    <option value="Compact">Compacte</option>
                  </select>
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
                  onChange={async (e) => {
                    const file = e.target.files[0];
                    if (file) {
                      try {
                        const { uploadCarImage } = await import('../../../services/cars.service');
                        const imageUrl = await uploadCarImage(file);
                        setFormData({ ...formData, image: imageUrl });
                      } catch (error) {
                        alert('Erreur lors du téléchargement de l\'image');
                      }
                    }
                  }} 
                />
                {formData.image && <img src={formData.image} alt="Preview" style={{ width: '100px', marginTop: '10px', borderRadius: '8px' }} />}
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

export default AdminCars;
