import React from 'react';
import PageHeader from '../components/common/PageHeader';
import EngagementCards from '../components/dashboard/EngagementCards';
import LocationMap from '../components/dashboard/LocationMap';

const Audience = () => (
  <>
    <PageHeader title="Audience et engagement" />
    <EngagementCards />
    <LocationMap />
  </>
);

export default Audience;
