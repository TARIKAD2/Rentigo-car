import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Car, 
  CalendarDays, 
  Users, 
  MessageSquare, 
  LogOut 
} from 'lucide-react';
import './AdminSidebar.css';
import { logout } from '../../../services/auth.service';

const AdminSidebar = () => {
  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-header">
        <h2>Rentigo Admin</h2>
      </div>
      <nav className="admin-nav">
        <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <LayoutDashboard size={20} />
          <span>Tableau de bord</span>
        </NavLink>
        <NavLink to="/admin/cars" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <Car size={20} />
          <span>Voitures</span>
        </NavLink>
        <NavLink to="/admin/bookings" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <CalendarDays size={20} />
          <span>Réservations</span>
        </NavLink>
        <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <Users size={20} />
          <span>Utilisateurs</span>
        </NavLink>
        <NavLink to="/admin/reviews" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <MessageSquare size={20} />
          <span>Avis</span>
        </NavLink>
      </nav>
      <div className="admin-sidebar-footer">
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
