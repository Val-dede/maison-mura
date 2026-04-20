import { describe, it, expect } from "vitest";
import { adapters, detectTable } from "@/data/adapter";
import type { Order } from "@/data/schema";

describe("adapter", () => {
  it("parses an order row", () => {
    const row = {
      order_id: "ORD-1",
      order_date: "2024-01-01",
      order_datetime: "2024-01-01 10:00:00",
      customer_id: "CUS-1",
      customer_type: "B2C",
      channel: "DTC",
      device: "Mobile",
      payment_method: "CB",
      subtotal_ht_eur: "100",
      vat_eur: "20",
      shipping_eur: "5",
      discount_pct: "0",
      total_ttc_eur: "125",
      shipping_country: "France",
      shipping_city: "Paris",
      n_items: "2",
      status: "Livrée",
    };
    const o = adapters.orders(row) as Order;
    expect(o.order_id).toBe("ORD-1");
    expect(o.total_ttc_eur).toBe(125);
    expect(o.order_date).toBeInstanceOf(Date);
  });

  it("throws on missing required column", () => {
    expect(() => adapters.orders({ order_id: "x" })).toThrow(
      /missing columns/,
    );
  });

  it("detects table from columns", () => {
    expect(
      detectTable([
        "order_id",
        "customer_id",
        "total_ttc_eur",
        "status",
      ]),
    ).toBe("orders");
    expect(
      detectTable(["product_id", "retail_price_eur", "cost_eur"]),
    ).toBe("products");
    expect(detectTable(["foo", "bar"])).toBeNull();
  });
});
