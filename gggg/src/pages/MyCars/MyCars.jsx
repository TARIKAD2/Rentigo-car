import { useState, useEffect } from 'react';
import { getMyCars, createCar, deleteCar } from '../../services/cars.service';
import { useAuth } from '../../hooks/useAuth';
import './MyCars.css';

function MyCars() {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    year: new Date().getFullYear(),
    price_per_day: '',
    fuel_type: 'Diesel',
    transmission: 'Auto',
    location: '',
    seats: 5,
    description: '',
    images: [] 
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const data = await getMyCars();
      setCars(data);
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);

    // Create previews
    const previews = files.map(file => URL.createObjectURL(file));
    setPreviewImages(previews);
  };

  const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Frontend validation for images
    if (selectedFiles.length === 0) {
      alert('Please select at least one photo of your car.');
      return;
    }

    try {
      const dataToSend = new FormData();
      
      // Append basic fields
      Object.keys(formData).forEach(key => {
        if (key !== 'images') {
          const value = formData[key];
          if (value !== undefined && value !== null && value !== '') {
            dataToSend.append(key, value);
          }
        }
      });

      // Append files
      selectedFiles.forEach(file => {
        dataToSend.append('images', file);
      });

      await createCar(dataToSend);
      setShowAddModal(false);
      fetchCars();
      
      // Reset form
      setFormData({
        name: '',
        brand: '',
        year: new Date().getFullYear(),
        price_per_day: '',
        fuel_type: 'Diesel',
        transmission: 'Auto',
        location: '',
        seats: 5,
        description: '',
        images: []
      });
      setSelectedFiles([]);
      setPreviewImages([]);
    } catch (error) {
      console.error('Error creating car:', error);
      const message = error.response?.data?.message || 'Error creating car. Please try again.';
      alert(`Failed to add car: ${message}`);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await deleteCar(id);
        fetchCars();
      } catch (error) {
        console.error('Error deleting car:', error);
      }
    }
  };

  if (loading) {
    return <div className="my-cars-loading">Loading your fleet...</div>;
  }

  return (
    <div className="my-cars-container">
      <div className="my-cars-header">
        <h1>My Fleet</h1>
        <p>Manage your listed vehicles and add new ones to your catalog.</p>
        <button className="add-car-btn" onClick={() => setShowAddModal(true)}>
          + Add New Car
        </button>
      </div>

      {cars.length === 0 ? (
        <div className="no-cars-empty">
          <div className="empty-icon">🚗</div>
          <h2>No cars listed yet</h2>
          <p>You haven't added any cars to your fleet. Start earning by listing your first vehicle!</p>
          <button className="add-car-btn" onClick={() => setShowAddModal(true)}>List Your First Car</button>
        </div>
      ) : (
        <div className="cars-grid-owner">
          {cars.map((car) => (
            <div key={car._id} className="owner-car-card">
              <div className="car-card-img">
                <img src={getImageUrl(car.images[0])} alt={car.name} />
                <div className="car-status-badge">{car.isAvailable ? 'Active' : 'Hidden'}</div>
              </div>
              <div className="car-card-details">
                <h3>{car.brand} {car.name}</h3>
                <p className="car-location-tag">📍 {car.location}</p>
                <div className="car-stats-mini">
                  <span>{car.year}</span>
                  <span>•</span>
                  <span>{car.transmission}</span>
                  <span>•</span>
                  <span>{car.fuel_type}</span>
                </div>
                <div className="car-card-footer-owner">
                  <span className="price-tag">{car.price_per_day} DH <span>/ day</span></span>
                  <div className="owner-actions">
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(car._id)}>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAddModal && (
        <div className="modal-overlay-owner">
          <div className="add-car-modal">
            <div className="modal-header">
              <h2>Add New Car</h2>
              <button className="close-modal-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="add-car-form">
              <div className="form-grid-owner">
                <div className="form-group-owner">
                  <label>Car Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g. Golf 8" required />
                </div>
                <div className="form-group-owner">
                  <label>Brand</label>
                  <input type="text" name="brand" value={formData.brand} onChange={handleInputChange} placeholder="e.g. Volkswagen" required />
                </div>
                <div className="form-group-owner">
                  <label>Year</label>
                  <input type="number" name="year" value={formData.year} onChange={handleInputChange} required />
                </div>
                <div className="form-group-owner">
                  <label>Price per Day (DH)</label>
                  <input type="number" name="price_per_day" value={formData.price_per_day} onChange={handleInputChange} required />
                </div>
                <div className="form-group-owner">
                  <label>Transmission</label>
                  <select name="transmission" value={formData.transmission} onChange={handleInputChange}>
                    <option value="Auto">Auto</option>
                    <option value="Manuelle">Manuelle</option>
                  </select>
                </div>
                <div className="form-group-owner">
                  <label>Fuel Type</label>
                  <select name="fuel_type" value={formData.fuel_type} onChange={handleInputChange}>
                    <option value="Diesel">Diesel</option>
                    <option value="Essence">Essence</option>
                    <option value="Electrique">Electrique</option>
                    <option value="Hybride">Hybride</option>
                  </select>
                </div>
                <div className="form-group-owner">
                  <label>Location</label>
                  <input type="text" name="location" value={formData.location} onChange={handleInputChange} placeholder="e.g. Casablanca" required />
                </div>
                <div className="form-group-owner">
                  <label>Seats</label>
                  <input type="number" name="seats" value={formData.seats} onChange={handleInputChange} required />
                </div>
              </div>

              <div className="form-group-owner full-width" style={{ marginTop: '20px' }}>
                <label>Car Photos (Select up to 5)</label>
                <div className="file-upload-container-owner">
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*" 
                    onChange={handleFileChange}
                    id="car-photos"
                    hidden
                  />
                  <label htmlFor="car-photos" className="file-upload-label-owner">
                    <span className="upload-icon-owner">📸</span>
                    <span>Click to select photos</span>
                  </label>
                </div>
                
                {previewImages.length > 0 && (
                  <div className="previews-container-owner">
                    {previewImages.map((src, idx) => (
                      <div key={idx} className="preview-item-owner">
                        <img src={src} alt="Preview" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-group-owner full-width">
                <label>Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Describe your car's condition and rules..." rows="3"></textarea>
              </div>
              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="submit-car-btn">Publish Car</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyCars;
