import React from 'react';
import AdminSidebar from '../AdminSidebar/AdminSidebar';
import './AdminLayout.css';

const AdminLayout = ({ children }) => {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content">
        <header className="admin-topbar">
          <div className="admin-breadcrumb">
            <span>Panneau d'administration</span>
          </div>
          <div className="admin-user-info">
            <span>Bienvenue, Admin</span>
          </div>
        </header>
        <div className="admin-page-container">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
