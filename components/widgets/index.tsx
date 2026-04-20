import type { ComponentType } from "react";
import type { KpiWidget, KpiResult } from "@/kpis/types";
import { NumberWidget, NumberSparkWidget } from "./number-widget";
import { LineChartWidget } from "./line-chart-widget";
import { BarChartWidget } from "./bar-chart-widget";
import { PieChartWidget } from "./pie-chart-widget";
import { DonutWidget } from "./donut-widget";
import { BarHWidget } from "./bar-h-widget";
import { TableWidget } from "./table-widget";
import { MapWidget } from "./map-widget";
import { SourcesListWidget } from "./sources-list-widget";

const NotImplemented: ComponentType<{ result: KpiResult }> = () => (
  <div className="p-4 text-sm text-[var(--ink-soft)]">
    Widget non disponible sur cette vue.
  </div>
);

export const widgetMap: Record<
  KpiWidget,
  ComponentType<{ result: KpiResult }>
> = {
  number: NumberWidget,
  "number-spark": NumberSparkWidget,
  "line-chart": LineChartWidget,
  "bar-chart": BarChartWidget,
  "bar-h": BarHWidget,
  "pie-chart": PieChartWidget,
  donut: DonutWidget,
  table: TableWidget,
  map: MapWidget,
  "sources-list": SourcesListWidget,
  funnel: NotImplemented,
  cohort: NotImplemented,
};
