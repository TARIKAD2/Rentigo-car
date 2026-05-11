import React from 'react';
import OwnerSidebar from './OwnerSidebar';
import './OwnerLayout.css';

const OwnerLayout = ({ children }) => {
  return (
    <div className="owner-layout">
      <OwnerSidebar />
      <main className="owner-main">
        <header className="owner-topbar">
          <div className="owner-breadcrumb">Espace Propriétaire</div>
          <div className="owner-user-info">
            <span>Bienvenue, Propriétaire</span>
          </div>
        </header>
        <div className="owner-content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default OwnerLayout;
