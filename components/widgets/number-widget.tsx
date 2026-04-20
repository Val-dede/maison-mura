import type { KpiResult } from "@/kpis/types";
import { formatValue, formatDelta } from "@/lib/currency";
import { Sparkline } from "./sparkline";

export function NumberWidget({ result }: { result: KpiResult }) {
  const { delta } = result;
  const invert = delta?.invert ?? false;
  const positive = delta
    ? invert
      ? delta.value < 0
      : delta.value > 0
    : false;
  const deltaColor = delta
    ? positive
      ? "var(--positive)"
      : "var(--negative)"
    : "var(--ink-soft)";
  const formatted = formatValue(result.primary.value, result.primary.format);
  return (
    <>
      <div className="kpi__value">
        {formatted}
        {result.primary.suffix ?? ""}
      </div>
      <div className="kpi__foot">
        {delta && (
          <span className="kpi__delta" style={{ color: deltaColor }}>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={positive ? "" : "rot-180"}
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            {formatDelta(delta.value)}
            <span className="kpi__delta-label">vs période précédente</span>
          </span>
        )}
        {result.subtitle && (
          <span className="kpi__subtitle">{result.subtitle}</span>
        )}
        {result.spark && result.spark.length > 0 && (
          <Sparkline data={result.spark} />
        )}
      </div>
    </>
  );
}

export const NumberSparkWidget = NumberWidget;
