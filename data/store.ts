import { create } from "zustand";
import type { Data } from "./schema";
import type {
  DashboardLayout,
  MultiViewLayout,
  TileDef,
  ViewId,
} from "./layout-types";
import type { PersistedFilters } from "@/lib/filters";
import { defaultMultiViewLayout, defaultLayouts } from "@/lib/default-layout";
import * as cache from "./cache";

export type { DashboardLayout, MultiViewLayout, TileDef, ViewId };

type State = {
  data: Data | null;
  layout: MultiViewLayout;
  theme: "light" | "dark";
  dataReady: boolean;
  parsingPct: number;
  parsingLabel: string;
  parsingErrors: string[];
};

type Actions = {
  hydrate: () => Promise<void>;
  setData: (d: Data, errors?: string[]) => Promise<void>;
  setParsing: (pct: number, label: string) => void;
  clearData: () => Promise<void>;
  setCurrentView: (v: ViewId) => Promise<void>;
  updateCurrentViewTiles: (tiles: TileDef[]) => Promise<void>;
  addTileToCurrentView: (
    kpiId: string,
    size?: { w: number; h: number },
  ) => Promise<void>;
  removeTileFromCurrentView: (id: string) => Promise<void>;
  resetCurrentView: () => Promise<void>;
  setFilters: (f: PersistedFilters) => Promise<void>;
  setTheme: (t: "light" | "dark") => Promise<void>;
};

export const useStore = create<State & Actions>((set, get) => ({
  data: null,
  layout: defaultMultiViewLayout,
  theme: "light",
  dataReady: false,
  parsingPct: 0,
  parsingLabel: "",
  parsingErrors: [],

  hydrate: async () => {
    const [data, layout, theme] = await Promise.all([
      cache.loadData(),
      cache.loadLayout(),
      cache.loadTheme(),
    ]);
    set({
      data: data ?? null,
      layout: layout ?? defaultMultiViewLayout,
      theme: theme ?? "light",
      dataReady: !!data,
    });
  },

  setData: async (d, errors = []) => {
    await cache.saveData(d);
    set({
      data: d,
      dataReady: true,
      parsingPct: 100,
      parsingErrors: errors,
    });
  },

  setParsing: (pct, label) => set({ parsingPct: pct, parsingLabel: label }),

  clearData: async () => {
    await cache.purgeData();
    set({
      data: null,
      dataReady: false,
      parsingPct: 0,
      parsingLabel: "",
      parsingErrors: [],
    });
  },

  setCurrentView: async (v) => {
    const layout = { ...get().layout, currentView: v };
    await cache.saveLayout(layout);
    set({ layout });
  },

  updateCurrentViewTiles: async (tiles) => {
    const { layout } = get();
    const view = layout.currentView;
    const nextViews = {
      ...layout.views,
      [view]: { ...layout.views[view], tiles },
    };
    const next = { ...layout, views: nextViews };
    await cache.saveLayout(next);
    set({ layout: next });
  },

  addTileToCurrentView: async (kpiId, size = { w: 4, h: 3 }) => {
    const { layout } = get();
    const view = layout.currentView;
    const id = crypto.randomUUID();
    const newTile: TileDef = {
      id,
      kpiId,
      x: 0,
      y: Infinity,
      w: size.w,
      h: size.h,
    };
    const nextTiles = [...layout.views[view].tiles, newTile];
    await get().updateCurrentViewTiles(nextTiles);
  },

  removeTileFromCurrentView: async (id) => {
    const { layout } = get();
    const view = layout.currentView;
    const nextTiles = layout.views[view].tiles.filter((t) => t.id !== id);
    await get().updateCurrentViewTiles(nextTiles);
  },

  resetCurrentView: async () => {
    const { layout } = get();
    const view = layout.currentView;
    const nextViews = {
      ...layout.views,
      [view]: defaultLayouts[view],
    };
    const next = { ...layout, views: nextViews };
    await cache.saveLayout(next);
    set({ layout: next });
  },

  setFilters: async (f) => {
    const { layout } = get();
    const view = layout.currentView;
    const nextViews = {
      ...layout.views,
      [view]: { ...layout.views[view], globalFilters: f },
    };
    const next = { ...layout, views: nextViews };
    await cache.saveLayout(next);
    set({ layout: next });
  },

  setTheme: async (t) => {
    await cache.saveTheme(t);
    set({ theme: t });
  },
}));

export const useCurrentView = () =>
  useStore((s) => s.layout.views[s.layout.currentView]);
