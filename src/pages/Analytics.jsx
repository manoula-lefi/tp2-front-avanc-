import React from 'react';
import PageHeader from '../components/common/PageHeader';
import ChannelChart from '../components/dashboard/ChannelChart';
import SourceTable from '../components/dashboard/SourceTable';
import TopPagesChart from '../components/dashboard/TopPagesChart';
import TrafficChart from '../components/dashboard/TrafficChart';

const Analytics = () => (
  <>
    <PageHeader title="Analyse du trafic" />
    <TrafficChart />
    <div className="data-row">
      <ChannelChart />
      <TopPagesChart />
    </div>
    <SourceTable />
  </>
);

export default Analytics;
