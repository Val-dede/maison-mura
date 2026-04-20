import { defineKpi } from "./define";
import { inPeriod, percentChange, groupBy } from "@/lib/agg";
import { monthKey } from "@/lib/dates";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "orders-count",
  title: "Commandes",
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
    const byMonth = groupBy(current, (o) => monthKey(o.order_date));
    const spark = [...byMonth.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, arr]) => arr.length);
    return {
      primary: { value: current.length, format: "number" },
      delta: {
        value: percentChange(current.length, prev.length),
        vs: "prev-period",
      },
      spark,
    };
  },
});
