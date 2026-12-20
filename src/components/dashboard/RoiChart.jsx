import React from 'react';
import { useDashboard } from '../../store/DashboardContext';
import { formatPercent } from '../../utils/helpers';
import Card from '../common/Card';
import HorizontalBars from './HorizontalBars';

const RoiChart = () => {
  const bars = useDashboard()
    .view.campaigns.map((c) => ({ label: c.name, value: c.roi }))
    .sort((a, b) => b.value - a.value);

  return (
    <Card title="ROI par campagne">
      {bars.length ? (
        <HorizontalBars data={bars} name="ROI" format={(n) => formatPercent(n, 0)} />
      ) : (
        <p className="empty">Aucune campagne sur cette période.</p>
      )}
      <p className="kpi-note">ROI = (revenu − dépense) ÷ dépense. En rose : campagne non rentable.</p>
    </Card>
  );
};

export default RoiChart;
