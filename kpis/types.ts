import type { Data } from "@/data/schema";
import type { ResolvedFilters } from "@/lib/filters";

export type Filters = ResolvedFilters;

export type KpiCategory = "sales" | "products" | "customers" | "marketing";
export type KpiWidget =
  | "number"
  | "number-spark"
  | "line-chart"
  | "bar-chart"
  | "bar-h"
  | "pie-chart"
  | "donut"
  | "table"
  | "map"
  | "funnel"
  | "sources-list"
  | "cohort";

export type KpiResult = {
  primary: {
    value: number | string;
    format?: "currency" | "percent" | "number" | "ratio";
    suffix?: string;
  };
  delta?: {
    value: number;
    vs: "prev-period" | "prev-year";
    invert?: boolean;
  };
  subtitle?: string;
  spark?: number[];
  series?: Array<{
    label: string;
    value: number;
    secondaryValue?: number;
    color?: string;
  }>;
  seriesPrev?: Array<{ label: string; value: number }>;
  rows?: Array<Record<string, string | number>>;
  columns?: Array<{
    key: string;
    label: string;
    format?: "currency" | "percent" | "number";
  }>;
  regions?: Array<{ code: string; label: string; value: number }>;
  funnel?: Array<{ name: string; value: number; label: string }>;
  cohorts?: Array<{ cohort: string; size: number; values: number[] }>;
};

export type KpiDefinition = {
  id: string;
  title: string;
  description?: string;
  category: KpiCategory;
  defaultSize: { w: number; h: number };
  widget: KpiWidget;
  compute: (data: Data, filters: Filters) => KpiResult;
};
