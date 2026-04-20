import type { KpiResult } from "@/kpis/types";
import { formatValue } from "@/lib/currency";

export function TableWidget({ result }: { result: KpiResult }) {
  const rows = result.rows ?? [];
  const cols = result.columns ?? [];
  if (cols.length === 0) {
    return (
      <div className="p-4 text-sm text-[var(--ink-soft)]">
        Pas de colonnes définies.
      </div>
    );
  }
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {cols.map((c) => (
                <td
                  key={c.key}
                  className={typeof r[c.key] === "number" ? "mono" : ""}
                >
                  {typeof r[c.key] === "number"
                    ? formatValue(r[c.key] as number, c.format)
                    : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
