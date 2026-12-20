import React from 'react';
import { useDashboard } from '../../store/DashboardContext';
import { formatNumber } from '../../utils/helpers';
import Card from '../common/Card';
import HorizontalBars from './HorizontalBars';

const TopPagesChart = () => {
  const { data, view } = useDashboard();
  const pages = data.pages.map((p) => ({
    label: p.path,
    value: Math.round((view.totals.pageViews * p.share) / 100),
  }));

  return (
    <Card title="Top pages visitées">
      <HorizontalBars data={pages} name="Pages vues" format={formatNumber} />
      <p className="kpi-note">Nombre de pages vues sur la période.</p>
    </Card>
  );
};

export default TopPagesChart;
