import type {
  DashboardLayout,
  MultiViewLayout,
  ViewId,
} from "@/data/layout-types";

// ⭐ ZONE ÉTUDIANT L1 — layouts par défaut pour chaque vue.
// Chaque vue est une grille 12 colonnes, drag & drop.

const makeLayout = (tiles: DashboardLayout["tiles"]): DashboardLayout => ({
  version: "v2",
  globalFilters: { dateRange: "all" },
  tiles,
});

export const defaultLayouts: Record<ViewId, DashboardLayout> = {
  accueil: makeLayout([
    { id: "a1", kpiId: "revenue-total", x: 0, y: 0, w: 3, h: 3 },
    { id: "a2", kpiId: "orders-count", x: 3, y: 0, w: 3, h: 3 },
    { id: "a3", kpiId: "aov", x: 6, y: 0, w: 3, h: 3 },
    { id: "a4", kpiId: "return-rate", x: 9, y: 0, w: 3, h: 3 },
    { id: "a5", kpiId: "revenue-evolution", x: 0, y: 3, w: 8, h: 5 },
    { id: "a6", kpiId: "channel-donut", x: 8, y: 3, w: 4, h: 5 },
  ]),
  ventes: makeLayout([
    { id: "v1", kpiId: "revenue-total", x: 0, y: 0, w: 3, h: 3 },
    { id: "v2", kpiId: "b2c-b2b-ratio", x: 3, y: 0, w: 3, h: 3 },
    { id: "v3", kpiId: "yoy-growth", x: 6, y: 0, w: 3, h: 3 },
    { id: "v4", kpiId: "best-month", x: 9, y: 0, w: 3, h: 3 },
    { id: "v5", kpiId: "revenue-evolution", x: 0, y: 3, w: 8, h: 5 },
    { id: "v6", kpiId: "top-categories-bar", x: 8, y: 3, w: 4, h: 5 },
  ]),
  clients: makeLayout([
    { id: "c1", kpiId: "new-customers", x: 0, y: 0, w: 4, h: 3 },
    { id: "c2", kpiId: "recurring-customers", x: 4, y: 0, w: 4, h: 3 },
    { id: "c3", kpiId: "loyalty-rate", x: 8, y: 0, w: 4, h: 3 },
    { id: "c4", kpiId: "customer-map", x: 0, y: 3, w: 12, h: 5 },
    { id: "c5", kpiId: "customer-type-split", x: 0, y: 8, w: 4, h: 5 },
    { id: "c6", kpiId: "top-products", x: 4, y: 8, w: 8, h: 5 },
  ]),
  marketing: makeLayout([
    { id: "m1", kpiId: "web-sessions", x: 0, y: 0, w: 4, h: 3 },
    { id: "m2", kpiId: "web-conversions", x: 4, y: 0, w: 4, h: 3 },
    { id: "m3", kpiId: "conversion-rate", x: 8, y: 0, w: 4, h: 3 },
    { id: "m4", kpiId: "campaign-roas", x: 0, y: 3, w: 8, h: 5 },
    { id: "m5", kpiId: "traffic-sources", x: 8, y: 3, w: 4, h: 5 },
    { id: "m6", kpiId: "web-traffic", x: 0, y: 8, w: 12, h: 5 },
  ]),
};

export const defaultMultiViewLayout: MultiViewLayout = {
  version: "v2",
  currentView: "accueil",
  views: defaultLayouts,
};

// Compat : utilisé par code legacy (non utilisé ici mais exporté pour sécurité)
export const defaultLayout: DashboardLayout = defaultLayouts.accueil;
