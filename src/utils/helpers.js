// ---------- Formatage ----------
const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
const compact = new Intl.NumberFormat('fr-FR', { notation: 'compact', maximumFractionDigits: 1 });

export const formatNumber = (n) => number.format(n);
export const formatCompact = (n) => compact.format(n);
export const formatMoney = (n, digits = 0) =>
  n.toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
export const formatDecimal = (n, digits = 1) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const formatPercent = (n, digits = 1) => `${formatDecimal(n, digits)} %`;
export const formatDuration = (seconds) => {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};
export const formatDate = (iso, options = { day: '2-digit', month: 'short' }) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('fr-FR', { ...options, timeZone: 'UTC' });

// Minuscules sans accents, pour la recherche : « Noël » -> « noel »
export const normalize = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// ---------- Périodes (dates au format AAAA-MM-JJ) ----------
const DAY_MS = 24 * 60 * 60 * 1000;

export const addDays = (iso, days) =>
  new Date(Date.parse(iso) + days * DAY_MS).toISOString().slice(0, 10);

// Nombre de jours entre deux dates, bornes incluses
export const countDays = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS) + 1;

const RANGE_DAYS = { today: 1, last7: 7, last30: 30, last90: 90 };

// Période choisie + période précédente de même durée
export const getPeriods = (dateRange, customRange, lastDate) => {
  const current =
    dateRange === 'custom'
      ? customRange
      : { from: addDays(lastDate, 1 - RANGE_DAYS[dateRange]), to: lastDate };
  const length = countDays(current.from, current.to);
  return {
    current,
    previous: { from: addDays(current.from, -length), to: addDays(current.from, -1) },
  };
};

export const filterDays = (daily, { from, to }) => daily.filter((d) => d.date >= from && d.date <= to);

// ---------- Calculs ----------
const ratio = (a, b) => (b ? a / b : 0);
const sum = (list, key) => list.reduce((total, item) => total + item[key], 0);

export const aggregateDays = (days) => {
  const sessions = sum(days, 'sessions');
  const visitors = sum(days, 'visitors');
  const conversions = sum(days, 'conversions');
  const sources = {};
  days.forEach((day) =>
    Object.entries(day.sources).forEach(([name, value]) => {
      sources[name] = (sources[name] || 0) + value;
    })
  );
  return {
    visitors,
    sessions,
    conversions,
    sources,
    revenue: sum(days, 'revenue'),
    pageViews: sum(days, 'pageViews'),
    conversionRate: ratio(conversions, visitors) * 100,
    bounceRate: ratio(sum(days, 'bounces'), sessions) * 100,
    avgDuration: ratio(sum(days, 'duration'), sessions),
    pagesPerSession: ratio(sum(days, 'pageViews'), sessions),
  };
};

// Indicateurs d'une campagne sur une période. Les totaux de la campagne sont
// répartis au prorata des jours compris dans la période ; null = hors période.
export const getCampaignStats = (campaign, period, lastDate) => {
  const end = campaign.end < lastDate ? campaign.end : lastDate;
  const from = campaign.start > period.from ? campaign.start : period.from;
  const to = end < period.to ? end : period.to;
  if (from > to) return null;

  const part = countDays(from, to) / countDays(campaign.start, end);
  const spent = campaign.spent * part;
  const revenue = campaign.revenue * part;
  const clicks = campaign.clicks * part;
  const conversions = campaign.conversions * part;
  return {
    ...campaign,
    spent,
    revenue,
    clicks,
    conversions,
    impressions: campaign.impressions === null ? null : campaign.impressions * part,
    budgetUsed: ratio(campaign.spent, campaign.budget) * 100,
    ctr: campaign.impressions === null ? null : ratio(campaign.clicks, campaign.impressions) * 100,
    cpc: ratio(spent, clicks),
    cpa: ratio(spent, conversions),
    conversionRate: ratio(conversions, clicks) * 100,
    roi: ratio(revenue - spent, spent) * 100,
  };
};

export const aggregateCampaigns = (campaigns) => {
  const spent = sum(campaigns, 'spent');
  const revenue = sum(campaigns, 'revenue');
  const clicks = sum(campaigns, 'clicks');
  const conversions = sum(campaigns, 'conversions');
  return {
    spent,
    revenue,
    conversions,
    cpa: ratio(spent, conversions),
    conversionRate: ratio(conversions, clicks) * 100,
    roi: ratio(revenue - spent, spent) * 100,
  };
};

// Évolution en % entre deux valeurs (null si la comparaison est impossible)
export const getChange = (current, previous) =>
  previous ? ((current - previous) / previous) * 100 : null;

// Regroupe les jours par jour / semaine (lundi) / mois
export const groupDays = (days, granularity) => {
  if (granularity === 'day') return days.map((d) => ({ ...d, label: formatDate(d.date) }));
  const groups = new Map();
  days.forEach((day) => {
    const weekday = (new Date(day.date).getUTCDay() + 6) % 7;
    const key = granularity === 'week' ? addDays(day.date, -weekday) : day.date.slice(0, 7);
    if (!groups.has(key)) groups.set(key, { key, visitors: 0, sessions: 0 });
    const group = groups.get(key);
    group.visitors += day.visitors;
    group.sessions += day.sessions;
  });
  return [...groups.values()].map((g) => ({
    ...g,
    label:
      granularity === 'week'
        ? `Sem. ${formatDate(g.key)}`
        : formatDate(`${g.key}-01`, { month: 'short', year: 'numeric' }),
  }));
};

// ---------- Export CSV ----------
// « ; » et virgule décimale : format attendu par Excel en français
export const toCsv = (columns, rows) => {
  const cell = (value) => {
    const text = typeof value === 'number' ? String(Math.round(value * 100) / 100).replace('.', ',') : String(value ?? '');
    return /[";\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [
    columns.map((c) => cell(c.label)).join(';'),
    ...rows.map((row) => columns.map((c) => cell(row[c.key])).join(';')),
  ].join('\r\n');
};

export const downloadCsv = (filename, csv) => {
  // \uFEFF (BOM) : permet à Excel de reconnaître les accents
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
