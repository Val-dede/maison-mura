import { defineKpi } from "./define";
import { sum, inPeriod } from "@/lib/agg";
import type { WebTraffic } from "@/data/schema";

export default defineKpi({
  id: "traffic-sources",
  title: "Sources de trafic",
  description: "Acquisition par canal",
  category: "marketing",
  defaultSize: { w: 4, h: 5 },
  widget: "sources-list",
  compute: (data, filters) => {
    const current = data.webTraffic.filter(
      inPeriod<WebTraffic>(filters.dateRange, "date"),
    );
    const sources: Array<{ label: string; field: keyof WebTraffic }> = [
      { label: "Recherche organique", field: "organic_search_sessions" },
      { label: "Social payé", field: "paid_social_sessions" },
      { label: "Recherche payée", field: "paid_search_sessions" },
      { label: "Direct", field: "direct_sessions" },
      { label: "Email", field: "email_sessions" },
      { label: "Referral", field: "referral_sessions" },
      { label: "Social organique", field: "social_organic_sessions" },
    ];
    const totals = sources.map((s) => ({
      label: s.label,
      value: sum(current, (w) => w[s.field] as number),
    }));
    const grand = totals.reduce((a, b) => a + b.value, 0) || 1;
    const series = totals
      .map((t) => ({
        label: t.label,
        value: t.value,
        secondaryValue: (t.value / grand) * 100,
      }))
      .sort((a, b) => b.value - a.value);
    return {
      primary: { value: grand, format: "number" },
      series,
    };
  },
});
