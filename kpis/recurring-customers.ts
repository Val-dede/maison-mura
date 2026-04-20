import { defineKpi } from "./define";
import { inPeriod, groupBy } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "recurring-customers",
  title: "Clients récurrents",
  description: "≥ 2 commandes sur la période",
  category: "customers",
  defaultSize: { w: 4, h: 3 },
  widget: "number",
  compute: (data, filters) => {
    const current = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byCust = groupBy(current, (o) => o.customer_id);
    const recurring = [...byCust.values()].filter(
      (arr) => arr.length >= 2,
    ).length;
    return {
      primary: { value: recurring, format: "number" },
    };
  },
});
