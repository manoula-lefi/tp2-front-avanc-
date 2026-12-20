// Génère public/data/marketing.json : 365 jours de données fictives.
// Lancer avec : npm run data
const fs = require('fs');
const path = require('path');

const LAST_DAY = '2026-12-20';
const NB_DAYS = 365;

// Générateur pseudo-aléatoire à graine fixe : mêmes données à chaque exécution
let seed = 42;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const noise = (amplitude) => 1 + (random() - 0.5) * 2 * amplitude;

const sources = [
  { name: 'Google', channel: 'Organique', weight: 0.35, bounceRate: 32.4, duration: 272, pages: 3.2 },
  { name: 'Facebook', channel: 'Social', weight: 0.11, bounceRate: 38.1, duration: 225, pages: 2.8 },
  { name: 'Instagram', channel: 'Social', weight: 0.09, bounceRate: 45.2, duration: 178, pages: 2.1 },
  { name: 'LinkedIn', channel: 'Social', weight: 0.05, bounceRate: 25.8, duration: 312, pages: 3.8 },
  { name: 'Newsletter', channel: 'Email', weight: 0.2, bounceRate: 22.4, duration: 365, pages: 4.2 },
  { name: 'Direct', channel: 'Direct', weight: 0.12, bounceRate: 40.1, duration: 150, pages: 2.0 },
  { name: 'Partenaires', channel: 'Référence', weight: 0.08, bounceRate: 36.5, duration: 205, pages: 2.6 },
];

const daily = [];
for (let i = NB_DAYS - 1; i >= 0; i--) {
  const d = new Date(`${LAST_DAY}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - i);
  const weekday = d.getUTCDay();
  const weekend = weekday === 0 || weekday === 6 ? 0.78 : 1;
  const growth = 1 + 0.35 * ((NB_DAYS - i) / NB_DAYS);
  const base = 4200 * growth * weekend * noise(0.1);

  const day = { date: d.toISOString().slice(0, 10), visitors: 0, sessions: 0, pageViews: 0, bounces: 0, duration: 0, sources: {} };
  sources.forEach((s) => {
    const visitors = Math.round(base * s.weight * noise(0.15));
    const sessions = Math.round(visitors * 1.18 * noise(0.03));
    day.sources[s.name] = visitors;
    day.visitors += visitors;
    day.sessions += sessions;
    day.pageViews += Math.round(sessions * s.pages * noise(0.05));
    day.bounces += Math.round(sessions * (s.bounceRate / 100) * noise(0.08));
    day.duration += Math.round(sessions * s.duration * noise(0.06));
  });
  day.conversions = Math.round(day.visitors * 0.0257 * noise(0.15));
  day.revenue = Math.round(day.conversions * 46 * noise(0.1));
  daily.push(day);
}

// Les montants et volumes sont cumulés du début de la campagne jusqu'à LAST_DAY
const campaigns = [
  { name: 'Black Friday 2026', channel: 'Social', status: 'completed', start: '2026-11-10', end: '2026-12-05', budget: 15000, spent: 14450, impressions: 2400000, clicks: 45200, conversions: 980, revenue: 52900 },
  { name: 'Offres de Noël', channel: 'Social', status: 'active', start: '2026-12-01', end: '2026-12-31', budget: 12000, spent: 7900, impressions: 1350000, clicks: 26800, conversions: 540, revenue: 27500 },
  { name: 'Newsletter T4', channel: 'Email', status: 'active', start: '2026-10-01', end: '2026-12-31', budget: 5000, spent: 4200, impressions: null, clicks: 18500, conversions: 720, revenue: 33100 },
  { name: 'Social Media T4', channel: 'Social', status: 'paused', start: '2026-10-01', end: '2026-12-10', budget: 8000, spent: 6750, impressions: 1800000, clicks: 32100, conversions: 260, revenue: 10900 },
  { name: 'Google Search Marque', channel: 'Organique', status: 'active', start: '2026-01-01', end: '2026-12-31', budget: 24000, spent: 22300, impressions: 5850000, clicks: 105400, conversions: 2900, revenue: 133400 },
  { name: 'Retargeting Display', channel: 'Référence', status: 'completed', start: '2026-09-01', end: '2026-11-30', budget: 6000, spent: 5900, impressions: 3200000, clicks: 28700, conversions: 118, revenue: 4850 },
  { name: 'LinkedIn B2B', channel: 'Social', status: 'active', start: '2026-11-01', end: '2027-01-31', budget: 9000, spent: 4600, impressions: 420000, clicks: 6300, conversions: 92, revenue: 11800 },
  { name: 'Influenceurs Instagram', channel: 'Social', status: 'active', start: '2026-11-20', end: '2026-12-31', budget: 7000, spent: 5100, impressions: 1900000, clicks: 21400, conversions: 101, revenue: 4300 },
  { name: 'Rentrée 2026', channel: 'Email', status: 'completed', start: '2026-08-20', end: '2026-09-20', budget: 6500, spent: 6100, impressions: 980000, clicks: 19800, conversions: 410, revenue: 18900 },
  { name: "Soldes d'été", channel: 'Social', status: 'completed', start: '2026-06-24', end: '2026-07-21', budget: 10000, spent: 9800, impressions: 2100000, clicks: 38600, conversions: 760, revenue: 34200 },
].map((c, i) => ({ id: i + 1, ...c }));

const data = {
  sources: sources.map(({ weight, ...s }) => s),
  // share = part du total, en %
  pages: [
    { path: '/accueil', share: 24 },
    { path: '/produits', share: 18 },
    { path: '/promotions', share: 14 },
    { path: '/blog', share: 11 },
    { path: '/panier', share: 8 },
    { path: '/contact', share: 5 },
  ],
  countries: [
    { name: 'France', share: 35 },
    { name: 'États-Unis', share: 24 },
    { name: 'Allemagne', share: 13 },
    { name: 'Royaume-Uni', share: 12 },
    { name: 'Canada', share: 8 },
    { name: 'Autres', share: 8 },
  ],
  cities: [
    { name: 'Paris', share: 13 },
    { name: 'New York', share: 9 },
    { name: 'Berlin', share: 7.5 },
    { name: 'Londres', share: 7 },
  ],
  campaigns,
  daily,
};

const file = path.join(__dirname, '..', 'public', 'data', 'marketing.json');
fs.writeFileSync(file, JSON.stringify(data));
console.log(`${daily.length} jours et ${campaigns.length} campagnes écrits dans ${file}`);
