"use client";
import { useMemo } from "react";
import { X } from "lucide-react";
import { kpiRegistry } from "@/kpis";
import { widgetMap } from "@/components/widgets";
import { useStore } from "@/data/store";
import { resolveFilters } from "@/lib/filters";
import type { KpiResult } from "@/kpis/types";

type ComputeOutcome =
  | { kind: "ok"; result: KpiResult }
  | { kind: "error"; message: string };

export function Tile({
  tileId,
  kpiId,
}: {
  tileId: string;
  kpiId: string;
}) {
  const data = useStore((s) => s.data);
  const rawFilters = useStore(
    (s) => s.layout.views[s.layout.currentView].globalFilters,
  );
  const removeTile = useStore((s) => s.removeTileFromCurrentView);
  const kpi = kpiRegistry[kpiId];

  const outcome = useMemo<ComputeOutcome | null>(() => {
    if (!kpi || !data) return null;
    try {
      const filters = resolveFilters(rawFilters);
      return { kind: "ok", result: kpi.compute(data, filters) };
    } catch (e) {
      return { kind: "error", message: (e as Error).message };
    }
  }, [kpi, data, rawFilters]);

  if (!kpi) {
    return (
      <div className="card h-full p-4 flex flex-col justify-center">
        <div className="text-sm font-semibold text-[var(--negative)]">
          KPI introuvable : {kpiId}
        </div>
        <button
          onClick={() => removeTile(tileId)}
          className="mt-2 text-xs text-[var(--ink-soft)] hover:underline self-start"
        >
          Supprimer ce widget
        </button>
      </div>
    );
  }

  const Widget = widgetMap[kpi.widget];
  const isNumber = kpi.widget === "number" || kpi.widget === "number-spark";

  if (isNumber) {
    return (
      <div className="kpi h-full relative drag-handle cursor-move">
        <div className="kpi__head">
          <span className="kpi__title">{kpi.title}</span>
          <button
            onMouseDown={(e) => e.stopPropagation()}
            onClick={() => removeTile(tileId)}
            aria-label="Supprimer ce widget"
            className="text-[var(--ink-soft)] hover:text-[var(--primary)] opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity"
            style={{ zIndex: 2 }}
          >
            <X size={14} />
          </button>
        </div>
        <div className="flex-1 flex flex-col justify-between gap-3">
          {!data && (
            <div className="text-sm text-[var(--ink-soft)]">
              Données indisponibles
            </div>
          )}
          {data && outcome?.kind === "error" && (
            <div className="text-sm text-[var(--negative)]">
              Erreur : {outcome.message}
            </div>
          )}
          {data && outcome?.kind === "ok" && (
            <Widget result={outcome.result} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card chart-card h-full flex flex-col">
      <header className="chart-card__head drag-handle cursor-move">
        <div>
          <h3 className="chart-card__title">{kpi.title}</h3>
          {kpi.description && (
            <p className="chart-card__subtitle">{kpi.description}</p>
          )}
        </div>
        <button
          onMouseDown={(e) => e.stopPropagation()}
          onClick={() => removeTile(tileId)}
          aria-label="Supprimer ce widget"
          className="icon-btn"
          style={{ width: 30, height: 30 }}
        >
          <X size={14} />
        </button>
      </header>
      <div className="chart-card__body flex-1 min-h-0">
        {!data && (
          <div className="p-3 text-sm text-[var(--ink-soft)]">
            Données indisponibles
          </div>
        )}
        {data && outcome?.kind === "error" && (
          <div className="p-3 text-sm text-[var(--negative)]">
            Erreur : {outcome.message}
          </div>
        )}
        {data && outcome?.kind === "ok" && (
          <Widget result={outcome.result} />
        )}
      </div>
    </div>
  );
}
