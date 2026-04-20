import { defineKpi } from "./define";
import { groupBy, sum, inPeriod } from "@/lib/agg";
import type { Order } from "@/data/schema";

const COLORS = ["#7B1E3A", "#B08968", "#4A2C2A", "#D4B896", "#A3355A", "#C97088"];

export default defineKpi({
  id: "channel-donut",
  title: "Répartition des canaux",
  description: "Part de CA par source",
  category: "sales",
  defaultSize: { w: 4, h: 5 },
  widget: "donut",
  compute: (data, filters) => {
    const current = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byChannel = groupBy(current, (o) => o.channel || "Autre");
    const total = sum(current, (o) => o.total_ttc_eur);
    const series = [...byChannel.entries()]
      .map(([label, arr], i) => ({
        label,
        value: Math.round(sum(arr, (o) => o.total_ttc_eur)),
        color: COLORS[i % COLORS.length],
      }))
      .sort((a, b) => b.value - a.value);
    return {
      primary: { value: total, format: "currency" },
      series,
    };
  },
});
