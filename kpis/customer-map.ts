import { defineKpi } from "./define";
import { groupBy } from "@/lib/agg";

export default defineKpi({
  id: "customer-map",
  title: "Clients par région",
  category: "customers",
  defaultSize: { w: 12, h: 6 },
  widget: "map",
  compute: (data) => {
    const byRegion = groupBy(
      data.customers,
      (c) => c.region || "Inconnue",
    );
    const regions = [...byRegion.entries()]
      .map(([label, arr]) => ({ code: label, label, value: arr.length }))
      .sort((a, b) => b.value - a.value);
    return {
      primary: { value: data.customers.length, format: "number" },
      regions,
    };
  },
});
