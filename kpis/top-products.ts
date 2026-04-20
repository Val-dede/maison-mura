import { defineKpi } from "./define";
import { groupBy, sum, topN, inPeriod } from "@/lib/agg";
import type { Order } from "@/data/schema";

export default defineKpi({
  id: "top-products",
  title: "Top 10 produits",
  category: "products",
  defaultSize: { w: 4, h: 4 },
  widget: "bar-chart",
  compute: (data, filters) => {
    const orderIdsInPeriod = new Set(
      data.orders
        .filter(inPeriod<Order>(filters.dateRange, "order_date"))
        .map((o) => o.order_id),
    );
    const items = data.orderItems.filter((i) =>
      orderIdsInPeriod.has(i.order_id),
    );
    const byProduct = groupBy(items, (i) => i.product_name);
    const ranked = topN(
      [...byProduct.entries()].map(([label, arr]) => ({
        label,
        value: Math.round(sum(arr, (i) => i.line_total_eur)),
      })),
      (x) => x.value,
      10,
    );
    return {
      primary: { value: ranked.length, format: "number" },
      series: ranked,
    };
  },
});
