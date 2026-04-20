import { defineKpi } from "./define";
import { groupBy, sum, inPeriod } from "@/lib/agg";
import { monthKey } from "@/lib/dates";
import type { Order } from "@/data/schema";

const MONTH_LABELS = [
  "Janvier","Février","Mars","Avril","Mai","Juin",
  "Juillet","Août","Septembre","Octobre","Novembre","Décembre",
];

export default defineKpi({
  id: "best-month",
  title: "Meilleur mois",
  category: "sales",
  defaultSize: { w: 3, h: 3 },
  widget: "number-spark",
  compute: (data, filters) => {
    const current = data.orders.filter(
      inPeriod<Order>(filters.dateRange, "order_date"),
    );
    const byMonth = groupBy(current, (o) => monthKey(o.order_date));
    const entries = [...byMonth.entries()]
      .map(([k, arr]) => ({
        key: k,
        total: sum(arr, (o) => o.total_ttc_eur),
      }))
      .sort((a, b) => b.total - a.total);
    const best = entries[0];
    const spark = [...byMonth.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, arr]) => sum(arr, (o) => o.total_ttc_eur));
    if (!best) {
      return { primary: { value: 0, format: "currency" }, spark };
    }
    const m = Number(best.key.slice(5)) - 1;
    const y = best.key.slice(0, 4);
    return {
      primary: { value: best.total, format: "currency" },
      subtitle: `${MONTH_LABELS[m]} ${y}`,
      spark,
    };
  },
});
