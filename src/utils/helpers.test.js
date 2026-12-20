import { addDays, aggregateDays, getCampaignStats, getChange, getPeriods, groupDays, toCsv } from './helpers';

const day = (date, visitors) => ({
  date, visitors, sessions: visitors * 2, pageViews: visitors * 6, bounces: visitors, duration: visitors * 120,
  conversions: visitors / 10, revenue: visitors, sources: { Google: visitors },
});

test('la période précédente a la même durée et précède la période courante', () => {
  expect(getPeriods('last7', null, '2026-12-20')).toEqual({
    current: { from: '2026-12-14', to: '2026-12-20' },
    previous: { from: '2026-12-07', to: '2026-12-13' },
  });
});

test('addDays passe les changements de mois', () => {
  expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
});

test('aggregateDays calcule les totaux et les taux', () => {
  const t = aggregateDays([day('2026-12-01', 100), day('2026-12-02', 300)]);
  expect(t.visitors).toBe(400);
  expect(t.conversionRate).toBeCloseTo(10);
  expect(t.bounceRate).toBeCloseTo(50);
  expect(t.pagesPerSession).toBeCloseTo(3);
  expect(t.avgDuration).toBeCloseTo(60);
  expect(t.sources.Google).toBe(400);
});

test('getCampaignStats répartit au prorata et calcule ROI et CPA', () => {
  const c = { start: '2026-12-01', end: '2026-12-10', budget: 2000, spent: 1000, revenue: 3000, clicks: 500, conversions: 50, impressions: null };
  const s = getCampaignStats(c, { from: '2026-12-06', to: '2026-12-20' }, '2026-12-20');
  expect(s.spent).toBeCloseTo(500);
  expect(s.roi).toBeCloseTo(200);
  expect(s.cpa).toBeCloseTo(20);
  expect(s.ctr).toBeNull();
  expect(getCampaignStats(c, { from: '2026-12-11', to: '2026-12-20' }, '2026-12-20')).toBeNull();
});

test('getChange renvoie null sans valeur précédente', () => {
  expect(getChange(120, 100)).toBeCloseTo(20);
  expect(getChange(120, 0)).toBeNull();
});

test('groupDays regroupe par semaine à partir du lundi', () => {
  const groups = groupDays([day('2026-12-13', 1), day('2026-12-14', 2), day('2026-12-20', 3)], 'week');
  expect(groups.map((g) => g.visitors)).toEqual([1, 5]);
});

test('toCsv échappe les caractères spéciaux', () => {
  expect(toCsv([{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }], [{ a: 'x;y', b: 1.5 }])).toBe('A;B\r\n"x;y";1,5');
});
