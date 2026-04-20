import { defineKpi } from "./define";
import { sum, inPeriod, percentChange } from "@/lib/agg";
import type { WebTraffic } from "@/data/schema";

export default defineKpi({
  id: "web-conversions",
  title: "Conversions",
  category: "marketing",
  defaultSize: { w: 4, h: 3 },
  widget: "number-spark",
  compute: (data, filters) => {
    const current = data.webTraffic.filter(
      inPeriod<WebTraffic>(filters.dateRange, "date"),
    );
    const prev = data.webTraffic.filter(
      inPeriod<WebTraffic>(filters.prevDateRange, "date"),
    );
    const total = sum(current, (w) => w.conversions);
    const prevTotal = sum(prev, (w) => w.conversions);
    return {
      primary: { value: total, format: "number" },
      delta: {
        value: percentChange(total, prevTotal),
        vs: "prev-period",
      },
      spark: current.map((w) => w.conversions),
    };
  },
});
