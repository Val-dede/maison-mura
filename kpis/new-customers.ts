import { defineKpi } from "./define";
import { inPeriod, percentChange, groupBy } from "@/lib/agg";
import { monthKey } from "@/lib/dates";
import type { Customer } from "@/data/schema";

export default defineKpi({
  id: "new-customers",
  title: "Nouveaux clients",
  category: "customers",
  defaultSize: { w: 4, h: 3 },
  widget: "number-spark",
  compute: (data, filters) => {
    const current = data.customers.filter(
      inPeriod<Customer>(filters.dateRange, "signup_date"),
    ).length;
    const prev = data.customers.filter(
      inPeriod<Customer>(filters.prevDateRange, "signup_date"),
    ).length;
    const byMonth = groupBy(
      data.customers.filter(
        inPeriod<Customer>(filters.dateRange, "signup_date"),
      ),
      (c) => monthKey(c.signup_date),
    );
    const spark = [...byMonth.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, arr]) => arr.length);
    return {
      primary: { value: current, format: "number" },
      delta: { value: percentChange(current, prev), vs: "prev-period" },
      spark,
    };
  },
});
