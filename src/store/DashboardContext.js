import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchMarketingData } from '../services/marketingData';
import { addDays, aggregateCampaigns, aggregateDays, filterDays, getCampaignStats, getPeriods } from '../utils/helpers';

const DashboardContext = createContext(null);
export const useDashboard = () => useContext(DashboardContext);

// useState dont la valeur est conservée dans le navigateur
const useStoredState = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // stockage indisponible (navigation privée) : on continue sans
    }
  }, [key, value]);
  return [value, setValue];
};

export const DashboardProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [darkMode, setDarkMode] = useStoredState('darkMode', false);
  const [dateRange, setDateRange] = useStoredState('dateRange', 'last30');
  const [customRange, setCustomRange] = useState(null);
  const [search, setSearch] = useState('');

  const loadData = useCallback(async () => {
    setError(false);
    try {
      const result = await fetchMarketingData();
      const lastDate = result.daily[result.daily.length - 1].date;
      setCustomRange({ from: addDays(lastDate, -13), to: lastDate });
      setData(result);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Toutes les données affichées dépendent de la période choisie
  const view = useMemo(() => {
    if (!data) return null;
    const { daily, campaigns } = data;
    const firstDate = daily[0].date;
    const lastDate = daily[daily.length - 1].date;
    const { current, previous } = getPeriods(dateRange, customRange, lastDate);
    const campaignsIn = (period) => campaigns.map((c) => getCampaignStats(c, period, lastDate)).filter(Boolean);

    const days = filterDays(daily, current);
    const currentCampaigns = campaignsIn(current);
    // Pas de comparaison si la période précédente sort de l'historique
    const hasPrevious = previous.from >= firstDate;
    return {
      firstDate,
      lastDate,
      period: current,
      days,
      totals: aggregateDays(days),
      previousTotals: hasPrevious ? aggregateDays(filterDays(daily, previous)) : null,
      campaigns: currentCampaigns,
      campaignTotals: aggregateCampaigns(currentCampaigns),
      previousCampaignTotals: hasPrevious ? aggregateCampaigns(campaignsIn(previous)) : null,
    };
  }, [data, dateRange, customRange]);

  const value = {
    data, view, error, loadData,
    darkMode, setDarkMode,
    dateRange, setDateRange,
    customRange, setCustomRange,
    search, setSearch,
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
};
