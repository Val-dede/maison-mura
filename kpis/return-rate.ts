import { defineKpi } from "./define";
import { inPeriod, percentChange, groupBy } from "@/lib/agg";
import { monthKey } from "@/lib/dates";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "return-rate",
  title: "Taux de retour",
  category: "products",
  defaultSize: { w: 3, h: 3 },
  widget: "number-spark",
  compute: (data, filters) => {
    const currentOrders = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const prevOrders = data.orders.filter(
      inPeriod<Order>(filters.prevDateRange, "order_date"),
    );
    const currentIds = new Set(currentOrders.map((o) => o.order_id));
    const prevIds = new Set(prevOrders.map((o) => o.order_id));
    const currentReturns = data.returns.filter((r) =>
      currentIds.has(r.order_id),
    ).length;
    const prevReturns = data.returns.filter((r) =>
      prevIds.has(r.order_id),
    ).length;
    const rate =
      currentOrders.length === 0
        ? 0
        : currentReturns / currentOrders.length;
    const prevRate =
      prevOrders.length === 0 ? 0 : prevReturns / prevOrders.length;

    const byMonth = groupBy(currentOrders, (o) => monthKey(o.order_date));
    const spark = [...byMonth.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, orders]) => {
        const ids = new Set(orders.map((o) => o.order_id));
        const ret = data.returns.filter((r) => ids.has(r.order_id)).length;
        return orders.length === 0 ? 0 : ret / orders.length;
      });

    return {
      primary: { value: rate, format: "percent" },
      delta: {
        value: percentChange(rate, prevRate),
        vs: "prev-period",
        invert: true,
      },
      spark,
    };
  },
});
