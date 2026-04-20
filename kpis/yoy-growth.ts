import { defineKpi } from "./define";
import { inPeriod, sum, percentChange } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "yoy-growth",
  title: "Croissance",
  category: "sales",
  defaultSize: { w: 3, h: 3 },
  widget: "number-spark",
  compute: (data, filters) => {
    const cur = sum(
      data.orders.filter(
        inPeriod<Order>(filters.dateRange, "order_date"),
      ),
      (o) => o.total_ttc_eur,
    );
    const prev = sum(
      data.orders.filter(
        inPeriod<Order>(filters.prevDateRange, "order_date"),
      ),
      (o) => o.total_ttc_eur,
    );
    const growth = percentChange(cur, prev);
    return {
      primary: { value: growth, format: "percent" },
      delta: {
        value: growth,
        vs: "prev-period",
      },
    };
  },
});
