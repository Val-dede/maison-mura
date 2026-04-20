import { defineKpi } from "./define";
import { groupBy, sum, topN, inPeriod } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "top-categories-bar",
  title: "Top catégories",
  description: "CA cumulé sur la période",
  category: "products",
  defaultSize: { w: 4, h: 5 },
  widget: "bar-h",
  compute: (data, filters) => {
    const orderIds = new Set(
      data.orders
        .filter(inPeriod<Order>(filters.dateRange, "order_date"))
        .map((o) => o.order_id),
    );
    const items = data.orderItems.filter((i) => orderIds.has(i.order_id));
    const byCat = groupBy(items, (i) => i.category || "Autre");
    const series = topN(
      [...byCat.entries()].map(([label, arr]) => ({
        label,
        value: Math.round(sum(arr, (i) => i.line_total_eur)),
      })),
      (x) => x.value,
      8,
    );
    return {
      primary: { value: series.length, format: "number" },
      series,
    };
  },
});
