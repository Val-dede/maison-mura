# ESNABS — Tableau de bord type

Template de dashboard e-commerce personnalisable pour étudiants. Architecture
client-side pure (pas de backend, pas de BDD serveur, pas de login) — React /
Next.js avec drag & drop des widgets.

## Objectif pédagogique

Chaque étudiant crée sa **propre branche** (`design/<nom>`) et personnalise :

- La **palette** et les **polices** (tokens CSS)
- Le **logo** et la **navigation** (sidebar)
- Les **layouts par défaut** de chaque vue
- Les **KPIs** disponibles (ajout / suppression)
- Les **types de widget** (graphique custom, tableau, carte…)

Le code _moteur_ (parser, worker, store, grid) reste partagé sur `main`.

## Démarrage

```bash
npm install
npm run dev         # http://localhost:3000
npm run test        # 32 tests
npm run typecheck
npm run build
```

Ouvrir [http://localhost:3000](http://localhost:3000), cliquer **"Charger le
dataset démo"** (7 CSV Maison Orta bundlés) ou déposer votre propre fichier
XLSX / ZIP de CSV.

## Branches

- **`main`** — version de base (palette neutre, 10 KPIs)
- **`design/maison-mura`** — design étudiant "parfumerie bordeaux & beige",
  multi-vues, sparklines, donut, bar-h
- **`design/<autre-étudiant>`** — à créer (voir
  [CUSTOMIZATION](docs/CUSTOMIZATION.md))

## Architecture

```
app/              # Next.js App Router (shell + globals.css)
components/
  shell/          # Sidebar, Topbar, Icon — navigation principale
  grid/           # react-grid-layout wrapper + Tile chrome
  widgets/        # 1 composant par type de widget
  upload/         # écran d'upload + dropzone
data/             # schema, adapter, store Zustand, cache IndexedDB
kpis/             # 1 fichier = 1 KPI, registry explicite
lib/              # agg, dates, currency, filters, theme tokens
workers/          # Web Worker parser (XLSX/ZIP/CSV → modèles typés)
public/sample/    # 7 CSV Maison Orta (dataset démo)
tests/            # Vitest : agg, adapter, KPI smoke
docs/             # specs, plans, guide de personnalisation
```

## Stack

Next.js 14 · TypeScript strict · Tailwind · Zustand · Recharts ·
react-grid-layout · SheetJS · fflate · idb-keyval · Vitest.

## Lien

- [Guide de personnalisation par branche](docs/CUSTOMIZATION.md)
