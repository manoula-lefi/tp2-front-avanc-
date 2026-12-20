import React from 'react';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { formatDecimal, getChange } from '../../utils/helpers';
import '../../styles/KpiCards.css';

// unit 'points' : écart en points (pour les taux) ; sinon évolution en %
// lowerIsBetter : une baisse est une bonne nouvelle (rebond, CPA)
const KpiCard = ({ title, value, previous, format, icon: Icon, color, unit, lowerIsBetter = false }) => {
  const hasPrevious = previous !== undefined && previous !== null;
  let change = null;
  if (hasPrevious) change = unit === 'points' ? value - previous : getChange(value, previous);

  let status = 'neutral';
  let TrendIcon = Minus;
  if (change !== null && Math.abs(change) >= 0.05) {
    const isGood = lowerIsBetter ? change < 0 : change > 0;
    status = isGood ? 'positive' : 'negative';
    TrendIcon = change > 0 ? TrendingUp : TrendingDown;
  }

  // Barre : valeur actuelle par rapport à la plus grande des deux périodes
  const max = Math.max(value, previous || 0);

  return (
    <div className={`kpi-card ${color}`}>
      <div className="kpi-header">
        <div className="kpi-icon">
          <Icon size={24} />
        </div>
        <div className={`trend-badge ${status}`}>
          <TrendIcon size={14} />
          <span>
            {change === null
              ? 'n/d'
              : `${status !== 'neutral' && change > 0 ? '+' : ''}${formatDecimal(status === 'neutral' ? 0 : change)} ${unit === 'points' ? 'pt' : '%'}`}
          </span>
        </div>
      </div>
      <div className="kpi-content">
        <p className="kpi-value">{format(value)}</p>
        <h2 className="kpi-title">{title}</h2>
      </div>
      <div className="kpi-footer">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${max > 0 ? Math.max(0, (value / max) * 100) : 0}%` }}></div>
        </div>
        <span className="period-label">
          {hasPrevious ? `Période précédente : ${format(previous)}` : 'Pas de période précédente disponible'}
        </span>
      </div>
    </div>
  );
};

export default KpiCard;
