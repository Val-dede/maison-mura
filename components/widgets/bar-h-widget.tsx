import type { KpiResult } from "@/kpis/types";
import { formatEUR } from "@/lib/currency";

export function BarHWidget({ result }: { result: KpiResult }) {
  const series = result.series ?? [];
  if (series.length === 0) {
    return (
      <div className="p-4 text-sm text-[var(--color-fg-muted)]">
        Aucune donnée
      </div>
    );
  }
  const max = Math.max(...series.map((s) => s.value), 1);
  return (
    <div className="bar-h">
      {series.map((s, i) => {
        const pct = (s.value / max) * 100;
        return (
          <div key={i} className="bar-h__row">
            <div className="bar-h__label">{s.label}</div>
            <div className="bar-h__track">
              <div
                className="bar-h__fill"
                style={{ width: `${pct.toFixed(1)}%` }}
              />
            </div>
            <div className="bar-h__val">{formatEUR(s.value)}</div>
          </div>
        );
      })}
    </div>
  );
}
