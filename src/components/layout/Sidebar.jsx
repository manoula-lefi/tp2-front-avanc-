import React from 'react';
import { NavLink } from 'react-router-dom';
import { BarChart3, FileText, Home, TrendingUp, Users } from 'lucide-react';
import { useDashboard } from '../../store/DashboardContext';
import { formatCompact } from '../../utils/helpers';
import '../../styles/Sidebar.css';

const menuItems = [
  { to: '/', icon: Home, label: 'Dashboard' },
  { to: '/trafic', icon: BarChart3, label: 'Analyse du trafic' },
  { to: '/campagnes', icon: TrendingUp, label: 'Campagnes' },
  { to: '/audience', icon: Users, label: 'Audience' },
  { to: '/rapports', icon: FileText, label: 'Rapports' },
];

const Sidebar = ({ isOpen, onNavigate }) => {
  const { view } = useDashboard();

  return (
    <aside id="sidebar" className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">M</div>
          <span className="logo-text">MarketingDash</span>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Menu principal">
        <h2 className="nav-title">Menu principal</h2>
        <ul className="nav-menu">
          {menuItems.map(({ to, icon: Icon, label }) => (
            <li key={to}>
              {/* NavLink ajoute la classe « active » sur la page courante */}
              <NavLink to={to} end className="nav-link" onClick={onNavigate}>
                <Icon size={20} />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {view && (
        <div className="sidebar-footer">
          <div className="user-stats">
            <div className="stat-item">
              <span className="stat-value">{view.campaigns.length}</span>
              <span className="stat-label">Campagnes</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{formatCompact(view.totals.visitors)}</span>
              <span className="stat-label">Visiteurs</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
