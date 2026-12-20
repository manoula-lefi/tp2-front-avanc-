import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Bell, Calendar, Moon, Search, Sun } from 'lucide-react';
import { useDashboard } from '../../store/DashboardContext';
import { formatPercent } from '../../utils/helpers';
import '../../styles/Header.css';

// Alertes calculées à partir des campagnes de la période
const getAlerts = (campaigns) =>
  campaigns
    .filter((c) => c.roi < 0 || (c.status === 'active' && c.budgetUsed >= 80))
    .map((c) => ({
      id: c.id,
      text:
        c.roi < 0
          ? `${c.name} : ROI négatif (${formatPercent(c.roi, 0)})`
          : `${c.name} : ${formatPercent(c.budgetUsed, 0)} du budget consommé`,
    }));

const Header = ({ isSidebarOpen, toggleSidebar }) => {
  const {
    view, darkMode, setDarkMode, dateRange, setDateRange, customRange, setCustomRange, search, setSearch,
  } = useDashboard();
  const [showAlerts, setShowAlerts] = useState(false);
  const navigate = useNavigate();
  const alerts = view ? getAlerts(view.campaigns) : [];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/campagnes');
  };

  // On garde toujours « du » <= « au », dans les limites des données
  const changeCustom = (key, value) => {
    if (!value || value < view.firstDate || value > view.lastDate) return;
    const next = { ...customRange, [key]: value };
    if (next.from > next.to) next[key === 'from' ? 'to' : 'from'] = value;
    setCustomRange(next);
  };

  return (
    <>
      <header className="dashboard-header">
        <div className="header-left">
          <button
            className="sidebar-toggle"
            onClick={toggleSidebar}
            aria-label="Afficher ou masquer le menu"
            aria-expanded={isSidebarOpen}
            aria-controls="sidebar"
          >
            <div className="hamburger">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
          <form className="search-bar" onSubmit={handleSearch} role="search">
            <Search size={20} />
            <input
              type="search"
              placeholder="Rechercher une campagne…"
              aria-label="Rechercher une campagne"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>
        </div>

        <div className="header-right">
          <div className="date-filter">
            <Calendar size={18} />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="date-select"
              aria-label="Période"
            >
              <option value="today">Aujourd'hui</option>
              <option value="last7">7 derniers jours</option>
              <option value="last30">30 derniers jours</option>
              <option value="last90">90 derniers jours</option>
              <option value="custom">Personnalisé</option>
            </select>
          </div>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Passer en mode clair' : 'Passer en mode sombre'}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="notification-wrapper">
            <button
              className="notification-btn"
              onClick={() => setShowAlerts(!showAlerts)}
              aria-label={`Notifications (${alerts.length})`}
              aria-expanded={showAlerts}
            >
              <Bell size={20} />
              {alerts.length > 0 && <span className="notification-badge">{alerts.length}</span>}
            </button>
            {showAlerts && (
              <div className="notification-panel">
                <strong>Alertes campagnes</strong>
                <ul>
                  {alerts.length === 0 && <li>Aucune alerte sur cette période.</li>}
                  {alerts.map((alert) => (
                    <li key={alert.id}>
                      <AlertTriangle size={16} />
                      {alert.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="user-profile">
            <div className="avatar user-avatar">AM</div>
            <div className="user-info">
              <span className="user-name">Alex Martin</span>
              <span className="user-role">Marketing Manager</span>
            </div>
          </div>
        </div>
      </header>

      {dateRange === 'custom' && view && (
        <div className="custom-range">
          {[['from', 'Du'], ['to', 'Au']].map(([key, label]) => (
            <label key={key}>
              {label}
              <input
                type="date"
                value={customRange[key]}
                min={view.firstDate}
                max={view.lastDate}
                onChange={(e) => changeCustom(key, e.target.value)}
              />
            </label>
          ))}
        </div>
      )}
    </>
  );
};

export default Header;
