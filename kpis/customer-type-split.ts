import { defineKpi } from "./define";
import { groupBy, inPeriod } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "customer-type-split",
  title: "Répartition B2B / B2C",
  category: "customers",
  defaultSize: { w: 4, h: 4 },
  widget: "pie-chart",
  compute: (data, filters) => {
    const ordersInPeriod = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byType = groupBy(ordersInPeriod, (o) => o.customer_type);
    const series = [...byType.entries()].map(([label, arr]) => ({
      label,
      value: arr.length,
    }));
    return {
      primary: { value: ordersInPeriod.length, format: "number" },
      series,
    };
  },
});
