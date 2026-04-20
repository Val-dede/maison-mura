import { defineKpi } from "./define";
import { inPeriod } from "@/lib/agg";
import type { WebTraffic } from "@/data/schema";

export default defineKpi({
  id: "web-traffic",
  title: "Trafic web quotidien",
  category: "marketing",
  defaultSize: { w: 4, h: 4 },
  widget: "line-chart",
  compute: (data, filters) => {
    const series = data.webTraffic
      .filter(inPeriod<WebTraffic>(filters.dateRange, "date"))
      .map((w) => ({
        label: w.date.toISOString().slice(0, 10),
        value: w.sessions,
        secondaryValue: w.conversions,
      }));
    return {
      primary: {
        value: series.reduce((s, x) => s + x.value, 0),
        format: "number",
      },
      series,
    };
  },
});
