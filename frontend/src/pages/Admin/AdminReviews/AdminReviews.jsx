import React, { useState, useEffect } from 'react';
import { getAllReviews, deleteReview } from '../../../services/review.service';
import { Trash2, Star, MessageCircle } from 'lucide-react';
import './AdminReviews.css';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const data = await getAllReviews();
      setReviews(data);
    } catch (error) {
      console.error('Failed to fetch reviews', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet avis ?')) {
      try {
        await deleteReview(id);
        setReviews(reviews.filter(r => r._id !== id));
      } catch (error) {
        alert('Échec de la suppression');
      }
    }
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <Star 
        key={i} 
        size={14} 
        fill={i < rating ? "#f59e0b" : "none"} 
        color={i < rating ? "#f59e0b" : "#cbd5e1"} 
      />
    ));
  };

  if (loading) return <div>Chargement des avis...</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Gérer les avis</h1>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Voiture</th>
              <th>Note</th>
              <th>Commentaire</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map(review => (
              <tr key={review._id}>
                <td>
                  <strong>{review.user?.name || 'Anonyme'}</strong>
                </td>
                <td>
                  <span>{review.car?.brand} {review.car?.model}</span>
                </td>
                <td>
                  <div className="rating-stars">
                    {renderStars(review.rating)}
                  </div>
                </td>
                <td>
                  <div className="comment-bubble" title={review.comment}>
                    <MessageCircle size={14} />
                    <span className="comment-text">{review.comment}</span>
                  </div>
                </td>
                <td>{new Date(review.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className="admin-actions">
                    <button 
                      onClick={() => handleDelete(review._id)} 
                      className="action-btn delete-btn"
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

export default AdminReviews;
