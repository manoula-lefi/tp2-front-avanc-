import React, { useState } from 'react';
import { Coins, Percent, TrendingUp } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import CampaignTable, { STATUS_LABELS } from '../components/dashboard/CampaignTable';
import KpiCard from '../components/dashboard/KpiCard';
import RoiChart from '../components/dashboard/RoiChart';
import { useDashboard } from '../store/DashboardContext';
import { formatMoney, formatPercent, normalize } from '../utils/helpers';

const Campaigns = () => {
  const { view, search, setSearch } = useDashboard();
  const { campaigns, campaignTotals: totals, previousCampaignTotals: previous } = view;
  const [status, setStatus] = useState('all');

  const text = normalize(search.trim());
  const filtered = campaigns.filter(
    (c) => (status === 'all' || c.status === status) && normalize(c.name).includes(text)
  );

  return (
    <>
      <PageHeader title="Performance des campagnes" />
      <div className="kpi-grid compact">
        <KpiCard title="ROI global" value={totals.roi} previous={previous?.roi} format={(n) => formatPercent(n, 0)} unit="points" icon={TrendingUp} color="green" />
        <KpiCard title="Coût d'acquisition (CPA)" value={totals.cpa} previous={previous?.cpa} format={(n) => formatMoney(n, 2)} lowerIsBetter icon={Coins} color="teal" />
        <KpiCard title="Taux de conversion (conversions ÷ clics)" value={totals.conversionRate} previous={previous?.conversionRate} format={(n) => formatPercent(n, 2)} unit="points" icon={Percent} color="purple" />
      </div>
      <div className="filters">
        <input
          type="search"
          className="filter-select"
          placeholder="Nom de campagne…"
          aria-label="Filtrer le tableau par nom"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="filter-select" aria-label="Filtrer le tableau par statut" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">Tous les statuts</option>
          {Object.entries(STATUS_LABELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>
      <CampaignTable campaigns={filtered} />
      <RoiChart />
    </>
  );
};

export default Campaigns;
