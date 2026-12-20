import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import { useDashboard } from '../../store/DashboardContext';
import '../../styles/Dashboard.css';

const isMobile = () => window.innerWidth <= 768;

const Layout = () => {
  const { view, error, loadData, darkMode } = useDashboard();
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => !isMobile());

  const closeOnMobile = () => {
    if (isMobile()) setIsSidebarOpen(false);
  };

  let content = <LoadingSpinner />;
  if (error) {
    content = (
      <div className="loading" role="alert">
        <p>Impossible de charger les données.</p>
        <Button onClick={loadData}>Réessayer</Button>
      </div>
    );
  } else if (view) {
    // Outlet : la page correspondant à l'URL
    content = (
      <div className="dashboard-grid">
        <Outlet />
      </div>
    );
  }

  return (
    <div className={`dashboard-container ${darkMode ? 'dark-mode' : ''}`}>
      <Sidebar isOpen={isSidebarOpen} onNavigate={closeOnMobile} />
      {isSidebarOpen && (
        <button className="sidebar-backdrop" aria-label="Fermer le menu" onClick={() => setIsSidebarOpen(false)} />
      )}
      <div className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Header isSidebarOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="dashboard-content">{content}</main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
