import React from 'react';
import { Coins, Eye, Percent, ShoppingCart, Users, Wallet } from 'lucide-react';
import { useDashboard } from '../../store/DashboardContext';
import { formatMoney, formatNumber, formatPercent } from '../../utils/helpers';
import KpiCard from './KpiCard';

const KpiCards = () => {
  const { totals, previousTotals, campaignTotals, previousCampaignTotals } = useDashboard().view;

  return (
    <div className="kpi-grid">
      <KpiCard title="Visiteurs" value={totals.visitors} previous={previousTotals?.visitors} format={formatNumber} icon={Users} color="blue" />
      <KpiCard title="Conversions" value={totals.conversions} previous={previousTotals?.conversions} format={formatNumber} icon={ShoppingCart} color="green" />
      <KpiCard title="Taux de conversion" value={totals.conversionRate} previous={previousTotals?.conversionRate} format={(n) => formatPercent(n, 2)} unit="points" icon={Percent} color="purple" />
      <KpiCard title="Revenu" value={totals.revenue} previous={previousTotals?.revenue} format={(n) => formatMoney(n)} icon={Wallet} color="orange" />
      <KpiCard title="Taux de rebond" value={totals.bounceRate} previous={previousTotals?.bounceRate} format={(n) => formatPercent(n)} unit="points" lowerIsBetter icon={Eye} color="red" />
      <KpiCard title="Coût d'acquisition (CPA) des campagnes" value={campaignTotals.cpa} previous={previousCampaignTotals?.cpa} format={(n) => formatMoney(n, 2)} lowerIsBetter icon={Coins} color="teal" />
    </div>
  );
};

export default KpiCards;
