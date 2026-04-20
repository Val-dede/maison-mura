import { defineKpi } from "./define";
import { inPeriod, groupBy } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "loyalty-rate",
  title: "Taux de fidélisation",
  description: "Part des clients récurrents",
  category: "customers",
  defaultSize: { w: 4, h: 3 },
  widget: "number",
  compute: (data, filters) => {
    const current = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byCust = groupBy(current, (o) => o.customer_id);
    const total = byCust.size;
    if (total === 0) {
      return { primary: { value: 0, format: "percent" } };
    }
    const recurring = [...byCust.values()].filter(
      (arr) => arr.length >= 2,
    ).length;
    return {
      primary: { value: recurring / total, format: "percent" },
    };
  },
});
