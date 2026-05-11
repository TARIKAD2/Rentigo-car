import React, { useState, useEffect } from 'react';
import { getStats } from '../../services/admin.service';
import { 
  Users, 
  Car, 
  Calendar, 
  CheckCircle, 
  Clock, 
  XCircle,
  Activity
} from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="admin-loading">Chargement des statistiques...</div>;

  const statCards = [
    { title: 'Utilisateurs', value: stats?.totalUsers, icon: <Users />, color: '#3b82f6' },
    { title: 'Voitures', value: stats?.totalCars, icon: <Car />, color: '#10b981' },
    { title: 'Réservations', value: stats?.totalBookings, icon: <Calendar />, color: '#8b5cf6' },
    { title: 'En attente', value: stats?.pendingBookings, icon: <Clock />, color: '#f59e0b' },
    { title: 'Confirmées', value: stats?.confirmedBookings, icon: <CheckCircle />, color: '#10b981' },
    { title: 'Annulées', value: stats?.cancelledBookings, icon: <XCircle />, color: '#ef4444' },
    { title: 'Disponibles', value: stats?.availableCars, icon: <Activity />, color: '#06b6d4' },
  ];

  return (
    <div className="admin-dashboard">
      <h1 className="admin-title">Tableau de bord - Aperçu</h1>
      <div className="stats-grid">
        {statCards.map((card, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: card.color + '20', color: card.color }}>
              {card.icon}
            </div>
            <div className="stat-info">
              <span className="stat-label">{card.title}</span>
              <h3 className="stat-value">{card.value || 0}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-activity-placeholder">
        <h2>Résumé du système</h2>
        <p>Bienvenue dans le système de gestion Rentigo. Utilisez la barre latérale pour gérer les voitures, les réservations et les utilisateurs.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
