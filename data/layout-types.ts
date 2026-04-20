import type { PersistedFilters } from "@/lib/filters";

export type ViewId = "accueil" | "ventes" | "clients" | "marketing";

export type TileDef = {
  id: string;
  kpiId: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type DashboardLayout = {
  version: "v2";
  tiles: TileDef[];
  globalFilters: PersistedFilters;
};

export type MultiViewLayout = {
  version: "v2";
  currentView: ViewId;
  views: Record<ViewId, DashboardLayout>;
};
