import React from 'react';
import { Globe, MapPin, Users } from 'lucide-react';
import { useDashboard } from '../../store/DashboardContext';
import { formatCompact, formatNumber, formatPercent } from '../../utils/helpers';
import Card from '../common/Card';

// Carte simulée : position approximative de chaque région
const REGIONS = [
  { name: 'Amérique du Nord', size: 'medium', top: '35%', left: '8%' },
  { name: 'Europe', size: 'large', top: '25%', left: '48%' },
  { name: 'Autres', size: 'small', top: '50%', left: '78%' },
];

const LocationMap = () => {
  const { data, view } = useDashboard();
  const { visitors } = view.totals;
  const part = (share) => formatNumber((visitors * share) / 100);
  const title = (
    <>
      <Globe size={20} /> Géographie des visiteurs
    </>
  );

  return (
    <Card title={title} variant="map" actions={<span className="map-period">Carte simulée</span>}>
      <div className="map-visualization">
        <div className="world-map">
          <div className="map-container">
            {REGIONS.map((r) => (
              <div key={r.name} className="map-region" style={{ top: r.top, left: r.left }}>
                <div className={`region-dot ${r.size}`}></div>
                <span className="region-label">{r.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="map-stats">
          <div className="stat-card">
            <div className="stat-icon"><Users size={20} /></div>
            <div className="stat-content">
              <span className="stat-number">{formatCompact(visitors)}</span>
              <span className="stat-label">Visiteurs</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon"><MapPin size={20} /></div>
            <div className="stat-content">
              <span className="stat-number">{data.countries[0].name}</span>
              <span className="stat-label">Premier pays</span>
            </div>
          </div>
        </div>
      </div>

      <div className="location-details">
        <div className="location-section">
          <h3 className="section-title">Top pays</h3>
          <div className="location-list">
            {data.countries.map((c) => (
              <div key={c.name} className="location-item">
                <div className="location-info">
                  <span className="country">{c.name}</span>
                  <span className="visitors">{part(c.share)}</span>
                </div>
                <div className="location-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${c.share}%` }}></div>
                  </div>
                  <span className="kpi-note">{formatPercent(c.share, 0)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="location-section">
          <h3 className="section-title">Top villes</h3>
          <div className="city-list">
            {data.cities.map((city, index) => (
              <div key={city.name} className="city-item">
                <div className="city-rank">{index + 1}</div>
                <div className="city-name">{city.name}</div>
                <span className="city-visitors">{part(city.share)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LocationMap;
