import type { KpiResult } from "@/kpis/types";

export function MapWidget({ result }: { result: KpiResult }) {
  const regions = result.regions ?? [];
  const max = Math.max(...regions.map((r) => r.value), 1);
  return (
    <div className="h-full overflow-auto p-3">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
        {regions.map((r) => {
          const opacity = 0.18 + (r.value / max) * 0.65;
          return (
            <div
              key={r.code}
              className="rounded-md px-3 py-2 flex items-center justify-between border border-[var(--border)]"
              style={{
                backgroundColor: `rgba(123, 30, 58, ${opacity})`,
                color: opacity > 0.55 ? "var(--beige)" : "var(--ink)",
              }}
            >
              <span className="text-sm truncate">{r.label}</span>
              <span className="text-sm font-semibold mono">{r.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
