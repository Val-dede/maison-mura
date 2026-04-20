import { defineKpi } from "./define";
import { sum, inPeriod, percentChange } from "@/lib/agg";
import type { WebTraffic } from "@/data/schema";

export default defineKpi({
  id: "web-sessions",
  title: "Sessions",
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
    const total = sum(current, (w) => w.sessions);
    const prevTotal = sum(prev, (w) => w.sessions);
    const spark = current.map((w) => w.sessions);
    return {
      primary: { value: total, format: "number" },
      delta: {
        value: percentChange(total, prevTotal),
        vs: "prev-period",
      },
      spark,
    };
  },
});
