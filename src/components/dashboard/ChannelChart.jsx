import React from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useDashboard } from '../../store/DashboardContext';
import { formatNumber, formatPercent } from '../../utils/helpers';
import Card from '../common/Card';
import ChartTooltip from '../common/ChartTooltip';

// Chaque canal garde toujours la même couleur
const COLORS = {
  Organique: 'var(--c1)',
  Social: 'var(--c2)',
  Email: 'var(--c3)',
  Direct: 'var(--c4)',
  Référence: 'var(--c5)',
};

const ChannelChart = () => {
  const { data, view } = useDashboard();
  const { totals } = view;

  const channels = Object.keys(COLORS).map((name) => ({
    name,
    value: data.sources
      .filter((s) => s.channel === name)
      .reduce((total, s) => total + (totals.sources[s.name] || 0), 0),
  }));
  const percent = (value) => formatPercent(totals.visitors ? (value / totals.visitors) * 100 : 0);
  const top = channels.reduce((best, c) => (c.value > best.value ? c : best));

  return (
    <Card title="Canaux d'acquisition">
      <div className="pie-chart-container">
        <div className="pie-chart">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={channels} dataKey="value" innerRadius="60%" outerRadius="95%" paddingAngle={2} stroke="none">
                {channels.map((c) => (
                  <Cell key={c.name} fill={COLORS[c.name]} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip format={(v) => `${formatNumber(v)} (${percent(v)})`} />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="pie-stats">
          {channels.map((c) => (
            <div key={c.name} className="pie-stat">
              <div className="stat-dot" style={{ backgroundColor: COLORS[c.name] }}></div>
              <div className="stat-info">
                <span className="stat-name">{c.name}</span>
                <span className="stat-percent">{percent(c.value)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-summary">
        <p className="summary-text">
          Canal principal : {top.name}, avec <strong>{percent(top.value)}</strong> des visiteurs de la période.
        </p>
      </div>
    </Card>
  );
};

export default ChannelChart;
