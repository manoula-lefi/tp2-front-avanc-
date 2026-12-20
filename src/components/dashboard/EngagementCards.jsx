import React from 'react';
import { Clock, Eye, Files } from 'lucide-react';
import { useDashboard } from '../../store/DashboardContext';
import { formatDecimal, formatDuration, formatPercent } from '../../utils/helpers';
import KpiCard from './KpiCard';

const EngagementCards = () => {
  const { totals, previousTotals } = useDashboard().view;

  return (
    <div className="kpi-grid compact">
      <KpiCard title="Taux de rebond" value={totals.bounceRate} previous={previousTotals?.bounceRate} format={(n) => formatPercent(n)} unit="points" lowerIsBetter icon={Eye} color="red" />
      <KpiCard title="Durée moyenne de session (min)" value={totals.avgDuration} previous={previousTotals?.avgDuration} format={formatDuration} icon={Clock} color="blue" />
      <KpiCard title="Pages par session" value={totals.pagesPerSession} previous={previousTotals?.pagesPerSession} format={(n) => formatDecimal(n, 2)} icon={Files} color="purple" />
    </div>
  );
};

export default EngagementCards;
