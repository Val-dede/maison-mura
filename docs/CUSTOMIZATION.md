# Guide de personnalisation — nouvelle branche étudiant

Chaque design étudiant vit sur sa propre branche `design/<nom>`. Ce guide liste
**uniquement les fichiers à toucher** pour adapter l'apparence et le contenu.
Le reste (parser, worker, store, grid, adapter) est géré par le template.

## Créer une nouvelle branche

```bash
git checkout main
git pull
git checkout -b design/<nom-du-projet>
```

Travaillez sur cette branche. Committez à chaque étape logique. Jamais de
merge direct dans `main` sans revue.

---

## Les 6 surfaces de personnalisation

### 1. Palette — `app/globals.css` *(L1, obligatoire)*

Les **CSS variables** sous `:root` pilotent toutes les couleurs. Pour un dark
mode, mettre les overrides sous `[data-theme="dark"]`.

```css
:root {
  --primary:       #7B1E3A;
  --primary-deep:  #5A1128;
  --beige:         #F5EDE4;
  --surface-card:  #FFFFFF;
  --ink:           #1F1A17;
  --font-serif:    "Cormorant Garamond", serif;
  --font-sans:     "Inter", sans-serif;
  --font-mono:     "JetBrains Mono", monospace;
  /* … */
}
```

**Miroir JS pour les charts** : `lib/theme/tokens.ts` duplique certaines
valeurs (palette chart) pour Recharts / charts custom. Garder les deux
synchronisés.

### 2. Polices — `app/layout.tsx` *(L1)*

Changer l'URL Google Fonts :

```tsx
<link
  href="https://fonts.googleapis.com/css2?family=<VotreFamille>&display=swap"
  rel="stylesheet"
/>
```

Puis mettre à jour les variables `--font-serif`, `--font-sans`, `--font-mono`
dans `globals.css`.

### 3. Logo + navigation — `components/shell/sidebar.tsx` *(L1/L2)*

- **Logo** : remplacer le monogramme `M` dans `.sidebar__logo > .mono-letter`
  par votre lettre / SVG.
- **Items de menu** : modifier le tableau `ITEMS` (id, label, icon). Les `id`
  doivent correspondre à des `ViewId` valides (voir
  `data/layout-types.ts`).

Ajouter de nouvelles icônes dans `components/shell/icon.tsx` (SVG inline,
trait 1.5).

### 4. Vues et layouts par défaut — `lib/default-layout.ts` *(L1)*

Chaque vue (`accueil`, `ventes`, `clients`, `marketing`) a son tableau de
tuiles initial. Grille 12 colonnes, `rowHeight = 64px`.

```ts
accueil: makeLayout([
  { id: "a1", kpiId: "revenue-total", x: 0, y: 0, w: 3, h: 3 },
  // …
]),
```

Pour ajouter **une nouvelle vue** (ex: `stocks`) :

1. Ajouter l'id dans `ViewId` (`data/layout-types.ts`)
2. Ajouter l'entrée dans `defaultLayouts` (`lib/default-layout.ts`)
3. Ajouter l'item dans la sidebar (`components/shell/sidebar.tsx`)
4. Ajouter les meta (kicker, title) dans `PAGE_META` de
   `components/shell/topbar.tsx`

### 5. KPIs — `kpis/*.ts` + `kpis/index.ts` *(L1/L2)*

Un KPI = un fichier. Contrat strict dans `kpis/types.ts`. Les calculs sont
des fonctions pures `(data, filters) => KpiResult`.

**Ajouter un KPI** en 3 étapes :

```ts
// kpis/mon-kpi.ts
import { defineKpi } from "./define";
import { sum, inPeriod } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "mon-kpi",
  title: "Mon indicateur",
  category: "sales",               // sales | products | customers | marketing
  defaultSize: { w: 3, h: 3 },
  widget: "number-spark",          // voir liste dans kpis/types.ts
  compute: (data, filters) => {
    const current = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    return {
      primary: { value: sum(current, (o) => o.total_ttc_eur), format: "currency" },
    };
  },
});
```

```ts
// kpis/index.ts
import monKpi from "./mon-kpi";

export const kpiRegistry = {
  // … KPIs existants
  [monKpi.id]: monKpi,
};
```

Le KPI apparaît automatiquement dans la palette **"+ Widget"** (groupée par
category).

### 6. Widgets — `components/widgets/*` + `widgets/index.tsx` *(L2)*

**Types existants** (voir `kpis/types.ts` → `KpiWidget`) :

| Type           | Quand l'utiliser                                  |
|---------------:|:--------------------------------------------------|
| `number`       | KPI simple, valeur + delta                        |
| `number-spark` | idem + mini-graphe (sparkline)                    |
| `line-chart`   | série temporelle                                  |
| `bar-chart`    | catégorielle verticale                            |
| `bar-h`        | classement horizontal (barres remplies)           |
| `pie-chart`    | proportions (< 6 parts)                           |
| `donut`        | proportions, interactive, total au centre         |
| `table`        | lignes + colonnes                                 |
| `map`          | répartition géographique (régions FR par défaut)  |
| `sources-list` | barres d'acquisition avec pourcentages            |
| `funnel`       | *placeholder* — à implémenter                     |
| `cohort`       | *placeholder* — à implémenter                     |

**Créer un nouveau type de widget** :

1. Ajouter la valeur dans `KpiWidget` (`kpis/types.ts`)
2. Créer `components/widgets/mon-widget.tsx` (reçoit `{ result: KpiResult }`)
3. L'enregistrer dans `widgetMap` (`components/widgets/index.tsx`)
4. Un KPI peut maintenant déclarer `widget: "mon-type"`

---

## Conventions

- **Pas de double wrapper** : la `Tile` gère déjà la carte (border + shadow +
  title). Un widget rend uniquement son contenu.
- **Draggable** : la tuile entière est le handle (`.drag-handle`). Pour
  empêcher une interaction interne de déclencher un drag, ajouter
  `onMouseDown={(e) => e.stopPropagation()}` sur le bouton.
- **Tests** : `tests/kpis/all.test.ts` valide que **chaque** KPI calcule sans
  erreur sur le mini-dataset. Ajouter un KPI = il est testé automatiquement.
- **Types stricts** : `npx tsc --noEmit` doit passer avant commit.

## Ce qu'on NE touche PAS

- `workers/parser.worker.ts` — parseur XLSX/ZIP/CSV
- `data/adapter.ts` — row → modèle typé (sauf pour ajouter une table)
- `data/store.ts`, `data/cache.ts` — état + persistance IndexedDB
- `components/grid/dashboard-grid.tsx` — wrapper react-grid-layout

Si vous devez modifier ces fichiers, votre branche diverge du template et
devient plus difficile à rebaser. Discutez-en avant.

## Pousser la branche

```bash
git add -A
git commit -m "feat(design): <nom> — palette + layout + KPIs custom"
git push -u origin design/<nom>
```

Ouvrir ensuite une pull request sur GitHub pour partager la prévisualisation.

## Référence : branche `design/maison-mura`

Exemple complet d'un design étudiant :
- Palette bordeaux `#7B1E3A` + beige `#F5EDE4`
- Polices Cormorant Garamond (serif) + Inter + JetBrains Mono
- 4 vues : Accueil / Ventes / Clients / Marketing
- Sparklines sur toutes les cartes numériques
- Donut, bar-h, sources-list ajoutés à la librairie de widgets
- 12 nouveaux KPIs (channel-donut, top-categories-bar, best-month,
  yoy-growth, b2c-b2b-ratio, new/recurring/loyalty customers, web
  sessions/conversions/rate, traffic-sources)
