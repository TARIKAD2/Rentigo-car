import React, { useState, useEffect } from 'react';
import { getOwnerStats } from '../../services/owner.service';
import { Car, Calendar, Clock, CheckCircle, Star } from 'lucide-react';
import './OwnerDashboard.css';

const OwnerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getOwnerStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch owner stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="owner-loading">Chargement des statistiques...</div>;

  const cards = [
    { title: 'Mes Voitures', value: stats?.totalCars, icon: <Car />, color: '#3b82f6' },
    { title: 'Total Réservations', value: stats?.totalBookings, icon: <Calendar />, color: '#8b5cf6' },
    { title: 'En attente', value: stats?.pendingBookings, icon: <Clock />, color: '#f59e0b' },
    { title: 'Confirmées', value: stats?.confirmedBookings, icon: <CheckCircle />, color: '#10b981' },
    { title: 'Avis', value: stats?.totalReviews, icon: <Star />, color: '#f43f5e' },
  ];

  return (
    <div className="owner-dashboard">
      <h1 className="owner-title">Aperçu du Propriétaire</h1>
      <div className="owner-stats-grid">
        {cards.map((card, index) => (
          <div key={index} className="owner-stat-card">
            <div className="ow-icon" style={{ backgroundColor: card.color + '20', color: card.color }}>
              {card.icon}
            </div>
            <div className="ow-info">
              <span className="ow-label">{card.title}</span>
              <h3 className="ow-value">{card.value || 0}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="owner-welcome-banner">
        <h2>Bon retour !</h2>
        <p>Vous avez {stats?.pendingBookings || 0} nouvelles réservations en attente d'action.</p>
      </div>
    </div>
  );
};

export default OwnerDashboard;
