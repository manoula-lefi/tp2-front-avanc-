import api from './api';

export const fetchMarketingData = async () => {
  const response = await api.get('/marketing.json');
  return response.data;
};
