import React from 'react';
import { useDashboard } from '../../store/DashboardContext';
import { formatDate } from '../../utils/helpers';

const LONG_DATE = { day: 'numeric', month: 'long', year: 'numeric' };

const PageHeader = ({ title, children }) => {
  const { from, to } = useDashboard().view.period;
  return (
    <div className="page-header">
      <div>
        <h1 className="page-title">{title}</h1>
        <p className="page-period">
          {from === to
            ? `Le ${formatDate(from, LONG_DATE)}`
            : `Du ${formatDate(from, LONG_DATE)} au ${formatDate(to, LONG_DATE)}`}
        </p>
      </div>
      {children}
    </div>
  );
};

export default PageHeader;
