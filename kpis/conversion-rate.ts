import { defineKpi } from "./define";
import { sum, inPeriod, percentChange } from "@/lib/agg";
import type { WebTraffic } from "@/data/schema";

export default defineKpi({
  id: "conversion-rate",
  title: "Taux de conversion",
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
    const sessions = sum(current, (w) => w.sessions);
    const conversions = sum(current, (w) => w.conversions);
    const rate = sessions === 0 ? 0 : conversions / sessions;
    const prevSessions = sum(prev, (w) => w.sessions);
    const prevConversions = sum(prev, (w) => w.conversions);
    const prevRate =
      prevSessions === 0 ? 0 : prevConversions / prevSessions;
    return {
      primary: { value: rate, format: "percent" },
      delta: {
        value: percentChange(rate, prevRate),
        vs: "prev-period",
      },
      spark: current.map((w) =>
        w.sessions === 0 ? 0 : w.conversions / w.sessions,
      ),
    };
  },
});
