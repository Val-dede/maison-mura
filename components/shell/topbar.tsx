"use client";
import { useState } from "react";
import { useStore } from "@/data/store";
import type { ViewId } from "@/data/layout-types";
import type { PersistedFilters } from "@/lib/filters";
import { Icon } from "./icon";
import { kpiList } from "@/kpis";
import type { KpiDefinition } from "@/kpis/types";

const PAGE_META: Record<ViewId, { kicker: string; title: string }> = {
  accueil: { kicker: "Vue d'ensemble", title: "Accueil" },
  ventes: { kicker: "Performance commerciale", title: "Ventes" },
  clients: { kicker: "Base cliente", title: "Clients" },
  marketing: { kicker: "Acquisition & tunnel", title: "Marketing" },
};

const PERIOD_OPTIONS: Array<{
  value: Exclude<PersistedFilters["dateRange"], object>;
  label: string;
}> = [
  { value: "last-30d", label: "30 jours" },
  { value: "last-year", label: "12 mois" },
  { value: "all", label: "Tout" },
];

const CATEGORY_LABEL: Record<string, string> = {
  sales: "Ventes",
  products: "Produits",
  customers: "Clients",
  marketing: "Marketing",
};

function WidgetPaletteButton() {
  const [open, setOpen] = useState(false);
  const addTile = useStore((s) => s.addTileToCurrentView);
  const grouped = kpiList().reduce<Record<string, KpiDefinition[]>>(
    (acc, k) => {
      (acc[k.category] ??= []).push(k);
      return acc;
    },
    {},
  );
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="icon-btn"
        aria-label="Ajouter un widget"
        title="Ajouter un widget"
      >
        <Icon name="plus" size={18} />
      </button>
      {open && (
        <div
          role="dialog"
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-[var(--surface-card)] rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-auto border border-[var(--border)]"
            style={{ borderRadius: "var(--radius)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="section-title mb-4">Ajouter un widget</h2>
            {Object.entries(grouped).map(([cat, items]) => (
              <div key={cat} className="mb-5">
                <div className="topbar__kicker mb-2">
                  {CATEGORY_LABEL[cat] ?? cat}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {items.map((k) => (
                    <button
                      key={k.id}
                      onClick={async () => {
                        await addTile(k.id, k.defaultSize);
                        setOpen(false);
                      }}
                      className="text-left px-3 py-2 rounded-md border border-[var(--border)] hover:bg-[var(--surface-sunken)] transition-colors"
                      style={{ borderRadius: "var(--radius-sm)" }}
                    >
                      <div className="text-sm font-medium">{k.title}</div>
                      {k.description && (
                        <div className="text-xs text-[var(--ink-soft)]">
                          {k.description}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export function Topbar() {
  const currentView = useStore((s) => s.layout.currentView);
  const theme = useStore((s) => s.theme);
  const setTheme = useStore((s) => s.setTheme);
  const resetCurrentView = useStore((s) => s.resetCurrentView);
  const clearData = useStore((s) => s.clearData);
  const filters = useStore(
    (s) => s.layout.views[s.layout.currentView].globalFilters,
  );
  const setFilters = useStore((s) => s.setFilters);

  const meta = PAGE_META[currentView];
  const currentDate =
    typeof filters.dateRange === "string" ? filters.dateRange : "all";

  return (
    <header className="topbar">
      <div>
        <p className="topbar__kicker">{meta.kicker}</p>
        <h1 className="topbar__title">{meta.title}</h1>
      </div>
      <div className="topbar__right">
        <div className="segmented" role="tablist" aria-label="Période">
          {PERIOD_OPTIONS.map((p) => (
            <button
              key={p.value}
              role="tab"
              aria-selected={currentDate === p.value}
              onClick={() => setFilters({ dateRange: p.value })}
              className={`segmented__btn ${
                currentDate === p.value ? "is-active" : ""
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <WidgetPaletteButton />
        <button
          onClick={resetCurrentView}
          className="icon-btn"
          aria-label="Réinitialiser le layout"
          title="Réinitialiser le layout"
        >
          <Icon name="refresh" size={16} />
        </button>
        <button
          onClick={clearData}
          className="icon-btn"
          aria-label="Réinitialiser les données"
          title="Réinitialiser les données"
        >
          <Icon name="trash" size={16} />
        </button>
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="icon-btn"
          aria-label="Basculer le thème"
        >
          <Icon name={theme === "light" ? "moon" : "sun"} size={16} />
        </button>
      </div>
    </header>
  );
}
