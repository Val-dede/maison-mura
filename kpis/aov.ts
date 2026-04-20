import { defineKpi } from "./define";
import { average, inPeriod, percentChange, groupBy } from "@/lib/agg";
import { monthKey } from "@/lib/dates";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "aov",
  title: "Panier moyen",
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
    const aov = average(current, (o) => o.total_ttc_eur);
    const prevAov = average(prev, (o) => o.total_ttc_eur);
    const byMonth = groupBy(current, (o) => monthKey(o.order_date));
    const spark = [...byMonth.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, arr]) => average(arr, (o) => o.total_ttc_eur));
    return {
      primary: { value: aov, format: "currency" },
      delta: { value: percentChange(aov, prevAov), vs: "prev-period" },
      spark,
    };
  },
});
