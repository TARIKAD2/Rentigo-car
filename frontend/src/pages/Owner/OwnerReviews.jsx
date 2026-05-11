import React, { useState, useEffect } from 'react';
import { getOwnerReviews } from '../../services/owner.service';
import { Star } from 'lucide-react';
import './OwnerReviews.css';

const OwnerReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const data = await getOwnerReviews();
      setReviews(data);
    } catch (error) {
      console.error('Failed to fetch owner reviews', error);
    } finally {
      setLoading(false);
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

  if (loading) return <div className="owner-loading">Chargement des avis...</div>;

  return (
    <div className="owner-page">
      <div className="owner-page-header">
        <h1>Avis sur mes voitures</h1>
      </div>

      <div className="ow-reviews-grid">
        {reviews.map(review => (
          <div key={review._id} className="ow-review-card">
            <div className="ow-review-header">
              <div className="ow-user-meta">
                <strong>{review.user?.name}</strong>
                <span>sur {review.car?.brand} {review.car?.model}</span>
              </div>
              <div className="ow-rating-stars">
                {renderStars(review.rating)}
              </div>
            </div>
            <p className="ow-review-comment">"{review.comment}"</p>
            <div className="ow-review-date">{new Date(review.createdAt).toLocaleDateString()}</div>
          </div>
        ))}
        {reviews.length === 0 && <p>Aucun avis pour le moment.</p>}
      </div>
    </div>
  );
};

export default OwnerReviews;
