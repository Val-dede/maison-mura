"use client";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { KpiResult } from "@/kpis/types";

export function LineChartWidget({ result }: { result: KpiResult }) {
  const data = result.series ?? [];
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 12, right: 12, bottom: 8, left: 0 }}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 10, fontFamily: "var(--font-mono)", fill: "var(--ink-soft)" }}
          axisLine={{ stroke: "var(--border)" }}
          tickLine={{ stroke: "var(--border)" }}
        />
        <YAxis
          tick={{ fontSize: 10, fontFamily: "var(--font-mono)", fill: "var(--ink-soft)" }}
          axisLine={{ stroke: "var(--border)" }}
          tickLine={{ stroke: "var(--border)" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--ink)",
            color: "var(--surface)",
            border: "none",
            borderRadius: "10px",
            fontSize: "12px",
            fontFamily: "var(--font-sans)",
          }}
          labelStyle={{ fontFamily: "var(--font-serif)", fontSize: 14 }}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke="var(--primary)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
