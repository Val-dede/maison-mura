import type { KpiResult } from "@/kpis/types";

export function SourcesListWidget({ result }: { result: KpiResult }) {
  const series = result.series ?? [];
  if (series.length === 0)
    return (
      <div className="p-4 text-sm text-[var(--color-fg-muted)]">
        Aucune donnée
      </div>
    );
  const max = Math.max(...series.map((s) => s.value), 1);
  return (
    <div className="sources">
      {series.map((s, i) => {
        const pct = (s.value / max) * 100;
        const label = s.secondaryValue ?? 0;
        return (
          <div key={i}>
            <div className="source-row__head">
              <span className="source-row__name">{s.label}</span>
              <span className="source-row__pct">
                {label.toFixed(1).replace(".", ",")} %
              </span>
            </div>
            <div className="source-row__bar">
              <div
                className="source-row__fill"
                style={{ width: `${pct.toFixed(1)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
