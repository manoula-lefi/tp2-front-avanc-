import React from 'react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import PageHeader from '../components/common/PageHeader';
import { useDashboard } from '../store/DashboardContext';
import { downloadCsv, formatDate, formatMoney, formatNumber, toCsv } from '../utils/helpers';

const DAY_COLUMNS = [
  { key: 'date', label: 'Date' },
  { key: 'visitors', label: 'Visiteurs' },
  { key: 'sessions', label: 'Sessions' },
  { key: 'pageViews', label: 'Pages vues' },
  { key: 'conversions', label: 'Conversions' },
  { key: 'revenue', label: 'Revenu (€)' },
];

const CAMPAIGN_COLUMNS = [
  { key: 'name', label: 'Campagne' },
  { key: 'status', label: 'Statut' },
  { key: 'budget', label: 'Budget (€)' },
  { key: 'spent', label: 'Dépensé (€)' },
  { key: 'clicks', label: 'Clics' },
  { key: 'conversions', label: 'Conversions' },
  { key: 'conversionRate', label: 'Taux de conversion (%)' },
  { key: 'cpa', label: 'CPA (€)' },
  { key: 'roi', label: 'ROI (%)' },
];

const Reports = () => {
  const { days, campaigns, period } = useDashboard().view;
  const suffix = `${period.from}_${period.to}.csv`;

  return (
    <>
      <PageHeader title="Rapports">
        <div className="filters">
          <Button onClick={() => downloadCsv(`trafic_${suffix}`, toCsv(DAY_COLUMNS, days))}>
            Exporter le trafic (CSV)
          </Button>
          <Button onClick={() => downloadCsv(`campagnes_${suffix}`, toCsv(CAMPAIGN_COLUMNS, campaigns))}>
            Exporter les campagnes (CSV)
          </Button>
        </div>
      </PageHeader>
      <Card title="Données journalières" variant="table">
        <div className="table-responsive scroll-table">
          <table className="data-table compact">
            <thead>
              <tr>
                {DAY_COLUMNS.map((c, i) => (
                  <th key={c.key} className={i ? 'num' : undefined}>{c.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...days].reverse().map((d) => (
                <tr key={d.date}>
                  <td>{formatDate(d.date, { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                  <td className="num">{formatNumber(d.visitors)}</td>
                  <td className="num">{formatNumber(d.sessions)}</td>
                  <td className="num">{formatNumber(d.pageViews)}</td>
                  <td className="num">{formatNumber(d.conversions)}</td>
                  <td className="num">{formatMoney(d.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
};

export default Reports;
