import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { formatCompact, formatMoney, formatPercent } from '../../utils/helpers';
import Button from '../common/Button';
import Card from '../common/Card';

const PAGE_SIZE = 5;
export const STATUS_LABELS = { active: 'Active', paused: 'En pause', completed: 'Terminée' };
const orNA = (value, format) => (value === null ? 'N/A' : format(value));

const columns = [
  { key: 'name', label: 'Campagne' },
  { key: 'status', label: 'Statut' },
  { key: 'budgetUsed', label: 'Budget utilisé' },
  { key: 'spent', label: 'Dépensé', num: true },
  { key: 'impressions', label: 'Impressions', num: true },
  { key: 'ctr', label: 'CTR', num: true },
  { key: 'cpc', label: 'CPC', num: true },
  { key: 'conversionRate', label: 'Conversion', num: true },
  { key: 'cpa', label: 'CPA', num: true },
  { key: 'roi', label: 'ROI', num: true },
];

const compare = (a, b) => (typeof a === 'string' ? a.localeCompare(b, 'fr') : (a ?? -1) - (b ?? -1));

const CampaignTable = ({ campaigns, showAllLink = false }) => {
  const [sort, setSort] = useState({ key: 'spent', desc: true });
  const [page, setPage] = useState(0);

  const sorted = [...campaigns].sort((a, b) => compare(a[sort.key], b[sort.key]) * (sort.desc ? -1 : 1));
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1); // les filtres peuvent réduire le nombre de pages
  const start = currentPage * PAGE_SIZE;
  const rows = sorted.slice(start, start + PAGE_SIZE);
  const spent = campaigns.reduce((total, c) => total + c.spent, 0);

  const changeSort = (key) => {
    setSort({ key, desc: sort.key === key ? !sort.desc : true });
    setPage(0);
  };

  const action = showAllLink && (
    <Link to="/campagnes" className="table-action">Voir tout</Link>
  );

  return (
    <Card title="Performances des campagnes" variant="table" actions={action}>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map(({ key, label, num }) => (
                <th
                  key={key}
                  className={num ? 'num' : undefined}
                  aria-sort={sort.key === key ? (sort.desc ? 'descending' : 'ascending') : undefined}
                >
                  <button type="button" className="sort-btn" onClick={() => changeSort(key)}>
                    {label}
                    {sort.key === key && (sort.desc ? <ArrowDown size={12} /> : <ArrowUp size={12} />)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td>
                  <div className="campaign-name">
                    <div className="campaign-icon">{c.name.charAt(0)}</div>
                    <span>{c.name}</span>
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${c.status}`}>{STATUS_LABELS[c.status]}</span>
                </td>
                <td>
                  <div className="progress-cell">
                    {formatPercent(c.budgetUsed, 0)} de {formatMoney(c.budget)}
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${Math.min(100, c.budgetUsed)}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="num">{formatMoney(c.spent)}</td>
                <td className="num">{orNA(c.impressions, formatCompact)}</td>
                <td className="num">{orNA(c.ctr, (n) => formatPercent(n, 2))}</td>
                <td className="num">{formatMoney(c.cpc, 2)}</td>
                <td className="num">{formatPercent(c.conversionRate, 2)}</td>
                <td className="num">{formatMoney(c.cpa, 2)}</td>
                <td className={`num ${c.roi >= 0 ? 'positive-text' : 'negative-text'}`}>{formatPercent(c.roi, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="empty">Aucune campagne ne correspond.</p>}
      </div>

      <div className="table-footer">
        <span className="summary-text">
          Dépensé sur la période : <strong>{formatMoney(spent)}</strong>
        </span>
        <div className="table-pagination">
          <Button className="pagination-btn" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>
            Précédent
          </Button>
          <span className="pagination-info">
            {rows.length ? `${start + 1}-${start + rows.length} sur ${sorted.length}` : '0'}
          </span>
          <Button className="pagination-btn" disabled={currentPage >= pageCount - 1} onClick={() => setPage(currentPage + 1)}>
            Suivant
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default CampaignTable;
