import { defineKpi } from "./define";
import { sum, inPeriod, percentChange, groupBy } from "@/lib/agg";
import { monthKey } from "@/lib/dates";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "revenue-total",
  title: "Chiffre d'affaires",
  category: "sales",
  defaultSize: { w: 3, h: 3 },
  widget: "number-spark",
  compute: (data, filters) => {
    const current = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const prev = data.orders.filter(
      inPeriod<Order>(filters.prevDateRange, "order_date"),
    );
    const total = sum(current, (o) => o.total_ttc_eur);
    const prevTotal = sum(prev, (o) => o.total_ttc_eur);
    const byMonth = groupBy(current, (o) => monthKey(o.order_date));
    const spark = [...byMonth.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, arr]) => sum(arr, (o) => o.total_ttc_eur));
    return {
      primary: { value: total, format: "currency" },
      delta: {
        value: percentChange(total, prevTotal),
        vs: "prev-period",
      },
      spark,
    };
  },
});
