import React, { useState } from 'react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useDashboard } from '../../store/DashboardContext';
import { formatCompact, formatNumber, formatPercent, groupDays } from '../../utils/helpers';
import Button from '../common/Button';
import Card from '../common/Card';
import ChartTooltip from '../common/ChartTooltip';

const GRANULARITIES = [
  { id: 'day', label: 'Journalier' },
  { id: 'week', label: 'Hebdomadaire' },
  { id: 'month', label: 'Mensuel' },
];

const TrafficChart = () => {
  const { days, totals } = useDashboard().view;
  const [granularity, setGranularity] = useState('day');
  const points = groupDays(days, granularity);
  const dot = points.length <= 14 ? { r: 4, strokeDasharray: 'none' } : false;
  const tick = { fontSize: 12, fill: 'var(--axis)' };

  const controls = (
    <div className="chart-controls">
      {GRANULARITIES.map(({ id, label }) => (
        <Button
          key={id}
          className={`chart-btn ${granularity === id ? 'active' : ''}`}
          aria-pressed={granularity === id}
          onClick={() => setGranularity(id)}
        >
          {label}
        </Button>
      ))}
    </div>
  );

  return (
    <Card title="Évolution du trafic" actions={controls}>
      <div className="chart-plot">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--grid)" />
            <XAxis dataKey="label" stroke="var(--grid)" tick={tick} minTickGap={24} />
            <YAxis stroke="var(--grid)" tick={tick} tickFormatter={formatCompact} width={52} />
            <Tooltip content={<ChartTooltip format={formatNumber} />} />
            <Legend formatter={(name) => <span style={{ color: 'var(--axis)' }}>{name}</span>} />
            <Line type="monotone" dataKey="visitors" name="Visiteurs" stroke="var(--c1)" strokeWidth={2} dot={dot} activeDot={{ r: 5 }} />
            <Line type="monotone" dataKey="sessions" name="Sessions" stroke="var(--c2)" strokeWidth={2} strokeDasharray="5 5" dot={dot} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-footer">
        <div className="chart-stats">
          <div className="stat">
            <span className="stat-label">Visiteurs</span>
            <span className="stat-value">{formatCompact(totals.visitors)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Sessions</span>
            <span className="stat-value">{formatCompact(totals.sessions)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Taux de rebond moyen</span>
            <span className="stat-value">{formatPercent(totals.bounceRate)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TrafficChart;
