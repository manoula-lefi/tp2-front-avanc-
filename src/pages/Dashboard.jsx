import React from 'react';
import PageHeader from '../components/common/PageHeader';
import CampaignTable from '../components/dashboard/CampaignTable';
import ChannelChart from '../components/dashboard/ChannelChart';
import KpiCards from '../components/dashboard/KpiCards';
import LiveVisitors from '../components/dashboard/LiveVisitors';
import SourceTable from '../components/dashboard/SourceTable';
import TopPagesChart from '../components/dashboard/TopPagesChart';
import TrafficChart from '../components/dashboard/TrafficChart';
import { useDashboard } from '../store/DashboardContext';

const Dashboard = () => {
  const { view } = useDashboard();
  return (
    <>
      <PageHeader title="Vue d'ensemble">
        <LiveVisitors />
      </PageHeader>
      <KpiCards />
      <div className="chart-row">
        <TrafficChart />
        <ChannelChart />
      </div>
      <CampaignTable campaigns={view.campaigns} showAllLink />
      <div className="data-row">
        <SourceTable />
        <TopPagesChart />
      </div>
    </>
  );
};

export default Dashboard;
