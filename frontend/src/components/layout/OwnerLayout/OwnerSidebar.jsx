import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Car, 
  Calendar, 
  Star, 
  LogOut,
  Home
} from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import './OwnerSidebar.css';

const OwnerSidebar = () => {
  const { logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Rentigo <span>Propriétaire</span></h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/owner/dashboard" className={({ isActive }) => isActive ? 'sidebar-item active' : 'sidebar-item'}>
          <LayoutDashboard size={20} />
          <span>Tableau de bord</span>
        </NavLink>
        <NavLink to="/owner/cars" className={({ isActive }) => isActive ? 'sidebar-item active' : 'sidebar-item'}>
          <Car size={20} />
          <span>Mes Voitures</span>
        </NavLink>
        <NavLink to="/owner/bookings" className={({ isActive }) => isActive ? 'sidebar-item active' : 'sidebar-item'}>
          <Calendar size={20} />
          <span>Réservations</span>
        </NavLink>
        <NavLink to="/owner/reviews" className={({ isActive }) => isActive ? 'sidebar-item active' : 'sidebar-item'}>
          <Star size={20} />
          <span>Avis</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/" className="sidebar-item">
          <Home size={20} />
          <span>Retour au site</span>
        </NavLink>
        <button onClick={logout} className="logout-btn">
          <LogOut size={20} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
};

export default OwnerSidebar;
