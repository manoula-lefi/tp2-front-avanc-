import React, { useState } from 'react';
import { useDashboard } from '../../store/DashboardContext';
import { formatDecimal, formatDuration, formatNumber, formatPercent, getChange } from '../../utils/helpers';
import Card from '../common/Card';

const SORTS = {
  visitors: { label: 'Par visiteurs', compare: (a, b) => b.visitors - a.visitors },
  bounceRate: { label: 'Par taux de rebond', compare: (a, b) => a.bounceRate - b.bounceRate },
  duration: { label: 'Par durée', compare: (a, b) => b.duration - a.duration },
};

const SourceTable = () => {
  const { data, view } = useDashboard();
  const { totals, previousTotals } = view;
  const [sortBy, setSortBy] = useState('visitors');

  const rows = data.sources
    .map((s) => {
      const visitors = totals.sources[s.name] || 0;
      return { ...s, visitors, change: previousTotals ? getChange(visitors, previousTotals.sources[s.name]) : null };
    })
    .sort(SORTS[sortBy].compare);

  const filter = (
    <select className="filter-select" aria-label="Trier les sources" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
      {Object.entries(SORTS).map(([key, { label }]) => (
        <option key={key} value={key}>{label}</option>
      ))}
    </select>
  );

  return (
    <Card title="Sources de trafic" variant="table" actions={filter}>
      <div className="table-responsive">
        <table className="data-table compact">
          <thead>
            <tr>
              <th>Source</th>
              <th className="num">Visiteurs</th>
              <th>Rebond</th>
              <th className="num">Durée</th>
              <th className="num">Pages/session</th>
              <th className="num">Tendance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.name}>
                <td>
                  <div className="source-item">
                    <div className="source-icon">{s.name.charAt(0)}</div>
                    <span>{s.name}</span>
                  </div>
                </td>
                <td className="num">{formatNumber(s.visitors)}</td>
                <td>
                  <div className="progress-cell">
                    {formatPercent(s.bounceRate)}
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${s.bounceRate}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="num">{formatDuration(s.duration)}</td>
                <td className="num">{formatDecimal(s.pages)}</td>
                <td className={`num ${s.change === null ? '' : s.change >= 0 ? 'positive-text' : 'negative-text'}`}>
                  {s.change === null ? 'n/d' : `${s.change > 0 ? '+' : ''}${formatPercent(s.change)}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default SourceTable;
