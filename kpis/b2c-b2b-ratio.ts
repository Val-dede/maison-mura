import { defineKpi } from "./define";
import { inPeriod, sum, percentChange } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "b2c-b2b-ratio",
  title: "B2C vs B2B",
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
    const b2cCur = sum(
      current.filter((o) => o.customer_type === "B2C"),
      (o) => o.total_ttc_eur,
    );
    const totalCur = sum(current, (o) => o.total_ttc_eur);
    const ratio = totalCur === 0 ? 0 : b2cCur / totalCur;

    const b2cPrev = sum(
      prev.filter((o) => o.customer_type === "B2C"),
      (o) => o.total_ttc_eur,
    );
    const totalPrev = sum(prev, (o) => o.total_ttc_eur);
    const prevRatio = totalPrev === 0 ? 0 : b2cPrev / totalPrev;

    return {
      primary: { value: ratio, format: "percent", suffix: " B2C" },
      delta: {
        value: percentChange(ratio, prevRatio),
        vs: "prev-period",
      },
    };
  },
});
