export type Order = {
  order_id: string;
  order_date: Date;
  order_datetime: Date;
  customer_id: string;
  customer_type: "B2C" | "B2B";
  channel: string;
  device: "Mobile" | "Desktop" | "Tablet";
  payment_method: string;
  subtotal_ht_eur: number;
  vat_eur: number;
  shipping_eur: number;
  discount_pct: number;
  total_ttc_eur: number;
  shipping_country: string;
  shipping_city: string;
  n_items: number;
  status: string;
};

export type OrderItem = {
  item_id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  category: string;
  quantity: number;
  unit_price_eur: number;
  discount_eur: number;
  line_total_eur: number;
  unit_cost_eur: number;
};

export type Customer = {
  customer_id: string;
  first_name: string;
  last_name: string;
  email: string;
  signup_date: Date;
  country: string;
  region: string;
  city: string;
  age_group: string;
  gender: "F" | "M" | "X" | "";
  acquisition_channel: string;
  customer_type: "B2C" | "B2B";
  company_name: string;
  marketing_opt_in: boolean;
};

export type Product = {
  product_id: string;
  product_name: string;
  category: string;
  subcategory: string;
  collection: string;
  cost_eur: number;
  retail_price_eur: number;
  margin_pct: number;
  launch_date: Date;
  weight_kg: number;
  is_active: boolean;
};

export type Return = {
  return_id: string;
  order_id: string;
  item_id: string;
  product_id: string;
  product_name: string;
  category: string;
  customer_id: string;
  order_date: Date;
  return_date: Date;
  delay_days: number;
  return_reason: string;
  quantity_returned: number;
  refund_amount_eur: number;
  refund_type: string;
  status: string;
};

export type MarketingCampaign = {
  campaign_id: string;
  campaign_name: string;
  channel: string;
  start_date: Date;
  end_date: Date;
  duration_days: number;
  budget_eur: number;
  spend_eur: number;
  impressions: number;
  clicks: number;
  ctr_pct: number;
  conversions: number;
  cvr_pct: number;
  revenue_attributed_eur: number;
  roas: number;
  cpa_eur: number;
};

export type WebTraffic = {
  date: Date;
  sessions: number;
  users: number;
  new_users: number;
  pageviews: number;
  avg_session_duration_sec: number;
  bounce_rate: number;
  conversions: number;
  conversion_rate_pct: number;
  mobile_share_pct: number;
  desktop_share_pct: number;
  tablet_share_pct: number;
  organic_search_sessions: number;
  paid_social_sessions: number;
  paid_search_sessions: number;
  direct_sessions: number;
  email_sessions: number;
  referral_sessions: number;
  social_organic_sessions: number;
};

export type Data = {
  orders: Order[];
  orderItems: OrderItem[];
  customers: Customer[];
  products: Product[];
  returns: Return[];
  marketingCampaigns: MarketingCampaign[];
  webTraffic: WebTraffic[];
};

export const TABLE_NAMES = [
  "orders",
  "orderItems",
  "customers",
  "products",
  "returns",
  "marketingCampaigns",
  "webTraffic",
] as const;
export type TableName = (typeof TABLE_NAMES)[number];
