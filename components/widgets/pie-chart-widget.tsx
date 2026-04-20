"use client";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import type { KpiResult } from "@/kpis/types";

const PALETTE = ["#7B1E3A", "#B08968", "#4A2C2A", "#D4B896", "#A3355A", "#C97088"];

export function PieChartWidget({ result }: { result: KpiResult }) {
  const data = result.series ?? [];
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="label" outerRadius="65%">
          {data.map((_, i) => (
            <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--ink)",
            color: "var(--surface)",
            border: "none",
            borderRadius: "10px",
            fontSize: "12px",
          }}
        />
        <Legend
          wrapperStyle={{
            fontSize: "12px",
            color: "var(--ink-mid)",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
