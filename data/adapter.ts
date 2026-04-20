import type {
  Order,
  OrderItem,
  Customer,
  Product,
  Return,
  MarketingCampaign,
  WebTraffic,
  TableName,
} from "./schema";

type Row = Record<string, string>;

const num = (v: string | undefined, fallback = 0): number => {
  if (v === undefined || v === "") return fallback;
  const n = Number(String(v).replace(",", "."));
  return Number.isNaN(n) ? fallback : n;
};
const bool = (v: string | undefined): boolean =>
  v === "True" || v === "true" || v === "1";
const date = (v: string | undefined): Date => {
  if (!v) return new Date(NaN);
  return new Date(v);
};

const requireFields = (row: Row, fields: string[], table: string) => {
  const missing = fields.filter((f) => !(f in row));
  if (missing.length > 0) {
    throw new Error(
      `Table ${table}: missing columns ${missing.join(", ")}`,
    );
  }
};

export const adapters: Record<TableName, (row: Row) => unknown> = {
  orders: (r) => {
    requireFields(
      r,
      ["order_id", "order_date", "customer_id", "total_ttc_eur"],
      "orders",
    );
    const o: Order = {
      order_id: r.order_id,
      order_date: date(r.order_date),
      order_datetime: date(r.order_datetime || r.order_date),
      customer_id: r.customer_id,
      customer_type: (r.customer_type as Order["customer_type"]) || "B2C",
      channel: r.channel ?? "",
      device: (r.device as Order["device"]) || "Desktop",
      payment_method: r.payment_method ?? "",
      subtotal_ht_eur: num(r.subtotal_ht_eur),
      vat_eur: num(r.vat_eur),
      shipping_eur: num(r.shipping_eur),
      discount_pct: num(r.discount_pct),
      total_ttc_eur: num(r.total_ttc_eur),
      shipping_country: r.shipping_country ?? "",
      shipping_city: r.shipping_city ?? "",
      n_items: num(r.n_items),
      status: r.status ?? "",
    };
    return o;
  },
  orderItems: (r) => {
    requireFields(
      r,
      ["item_id", "order_id", "product_id", "line_total_eur"],
      "orderItems",
    );
    const i: OrderItem = {
      item_id: r.item_id,
      order_id: r.order_id,
      product_id: r.product_id,
      product_name: r.product_name ?? "",
      category: r.category ?? "",
      quantity: num(r.quantity),
      unit_price_eur: num(r.unit_price_eur),
      discount_eur: num(r.discount_eur),
      line_total_eur: num(r.line_total_eur),
      unit_cost_eur: num(r.unit_cost_eur),
    };
    return i;
  },
  customers: (r) => {
    requireFields(r, ["customer_id", "signup_date"], "customers");
    const c: Customer = {
      customer_id: r.customer_id,
      first_name: r.first_name ?? "",
      last_name: r.last_name ?? "",
      email: r.email ?? "",
      signup_date: date(r.signup_date),
      country: r.country ?? "",
      region: r.region ?? "",
      city: r.city ?? "",
      age_group: r.age_group ?? "",
      gender: (r.gender as Customer["gender"]) || "",
      acquisition_channel: r.acquisition_channel ?? "",
      customer_type: (r.customer_type as Customer["customer_type"]) || "B2C",
      company_name: r.company_name ?? "",
      marketing_opt_in: bool(r.marketing_opt_in),
    };
    return c;
  },
  products: (r) => {
    requireFields(r, ["product_id", "retail_price_eur"], "products");
    const p: Product = {
      product_id: r.product_id,
      product_name: r.product_name ?? "",
      category: r.category ?? "",
      subcategory: r.subcategory ?? "",
      collection: r.collection ?? "",
      cost_eur: num(r.cost_eur),
      retail_price_eur: num(r.retail_price_eur),
      margin_pct: num(r.margin_pct),
      launch_date: date(r.launch_date),
      weight_kg: num(r.weight_kg),
      is_active: bool(r.is_active),
    };
    return p;
  },
  returns: (r) => {
    requireFields(r, ["return_id", "order_id"], "returns");
    const rt: Return = {
      return_id: r.return_id,
      order_id: r.order_id,
      item_id: r.item_id ?? "",
      product_id: r.product_id ?? "",
      product_name: r.product_name ?? "",
      category: r.category ?? "",
      customer_id: r.customer_id ?? "",
      order_date: date(r.order_date),
      return_date: date(r.return_date),
      delay_days: num(r.delay_days),
      return_reason: r.return_reason ?? "",
      quantity_returned: num(r.quantity_returned),
      refund_amount_eur: num(r.refund_amount_eur),
      refund_type: r.refund_type ?? "",
      status: r.status ?? "",
    };
    return rt;
  },
  marketingCampaigns: (r) => {
    requireFields(r, ["campaign_id"], "marketingCampaigns");
    const c: MarketingCampaign = {
      campaign_id: r.campaign_id,
      campaign_name: r.campaign_name ?? "",
      channel: r.channel ?? "",
      start_date: date(r.start_date),
      end_date: date(r.end_date),
      duration_days: num(r.duration_days),
      budget_eur: num(r.budget_eur),
      spend_eur: num(r.spend_eur),
      impressions: num(r.impressions),
      clicks: num(r.clicks),
      ctr_pct: num(r.ctr_pct),
      conversions: num(r.conversions),
      cvr_pct: num(r.cvr_pct),
      revenue_attributed_eur: num(r.revenue_attributed_eur),
      roas: num(r.roas),
      cpa_eur: num(r.cpa_eur),
    };
    return c;
  },
  webTraffic: (r) => {
    requireFields(r, ["date", "sessions"], "webTraffic");
    const w: WebTraffic = {
      date: date(r.date),
      sessions: num(r.sessions),
      users: num(r.users),
      new_users: num(r.new_users),
      pageviews: num(r.pageviews),
      avg_session_duration_sec: num(r.avg_session_duration_sec),
      bounce_rate: num(r.bounce_rate),
      conversions: num(r.conversions),
      conversion_rate_pct: num(r.conversion_rate_pct),
      mobile_share_pct: num(r.mobile_share_pct),
      desktop_share_pct: num(r.desktop_share_pct),
      tablet_share_pct: num(r.tablet_share_pct),
      organic_search_sessions: num(r.organic_search_sessions),
      paid_social_sessions: num(r.paid_social_sessions),
      paid_search_sessions: num(r.paid_search_sessions),
      direct_sessions: num(r.direct_sessions),
      email_sessions: num(r.email_sessions),
      referral_sessions: num(r.referral_sessions),
      social_organic_sessions: num(r.social_organic_sessions),
    };
    return w;
  },
};

const COLUMN_SIGNATURES: Array<{ table: TableName; must: string[] }> = [
  { table: "orderItems", must: ["item_id", "order_id", "line_total_eur"] },
  { table: "orders", must: ["order_id", "customer_id", "total_ttc_eur"] },
  { table: "customers", must: ["customer_id", "signup_date", "email"] },
  { table: "products", must: ["product_id", "retail_price_eur"] },
  {
    table: "returns",
    must: ["return_id", "order_id", "refund_amount_eur"],
  },
  { table: "marketingCampaigns", must: ["campaign_id", "roas"] },
  { table: "webTraffic", must: ["date", "sessions"] },
];

export function detectTable(columns: string[]): TableName | null {
  const set = new Set(columns);
  for (const sig of COLUMN_SIGNATURES) {
    if (sig.must.every((c) => set.has(c))) return sig.table;
  }
  return null;
}
