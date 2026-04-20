import { defineKpi } from "./define";
import { groupBy, sum, inPeriod } from "@/lib/agg";
import { monthKey } from "@/lib/dates";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "revenue-evolution",
  title: "Évolution du CA mensuel",
  category: "sales",
  defaultSize: { w: 8, h: 4 },
  widget: "line-chart",
  compute: (data, filters) => {
    const current = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byMonth = groupBy(current, (o) => monthKey(o.order_date));
    const series = [...byMonth.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([label, orders]) => ({
        label,
        value: Math.round(sum(orders, (o) => o.total_ttc_eur)),
      }));
    return {
      primary: { value: series.length, format: "number" },
      series,
    };
  },
});
