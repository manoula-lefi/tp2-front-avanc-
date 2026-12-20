# MarketingDash : tableau de bord marketing

Dashboard React 18 : Recharts, React Router, Context API, Axios. Les données sont fictives.

## Lancer le projet

```bash
npm install
npm start        # http://localhost:3000
npm test         # tests des calculs
npm run build    # version de production
npm run data     # régénère public/data/marketing.json
```

## Pages

| Page | Contenu |
|---|---|
| Dashboard | 6 KPI comparés à la période précédente, trafic, canaux, campagnes, sources, top pages |
| Analyse du trafic | Courbe jour / semaine / mois, canaux, top pages, sources |
| Campagnes | ROI, coût d'acquisition, conversion, recherche, filtre, tri, pagination |
| Audience | Taux de rebond, durée de session, pages par session, géographie |
| Rapports | Données journalières et export CSV |

## Organisation

- `src/services` : chargement des données avec Axios
- `src/store/DashboardContext.js` : état global (période, thème, recherche) et données filtrées
- `src/utils/helpers.js` : calculs et formatage (testés)
- `src/components` : `common`, `layout`, `dashboard`
- `src/pages` : une page par route

## Circulation des données

`marketing.json` → `services` → `DashboardContext` (filtre par période, calcule les totaux) → pages et composants.

## Hypothèses

- « Aujourd'hui » correspond au dernier jour du jeu de données (20 décembre 2026).
- Les totaux d'une campagne sont répartis également sur ses jours d'activité.
- Le nombre de visiteurs en ligne et la carte sont simulés.
