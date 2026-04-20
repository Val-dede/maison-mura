const NF = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const NF_DEC = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });

export type ValueFormat = "currency" | "percent" | "number" | "ratio";

export function formatEUR(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2).replace(".", ",") + " M€";
  if (n >= 10_000) return NF.format(Math.round(n / 1000)) + " k€";
  if (n >= 1_000) return (n / 1000).toFixed(1).replace(".", ",") + " k€";
  return Math.round(n) + " €";
}

export function formatEURExact(n: number): string {
  return NF.format(Math.round(n)) + " €";
}

export function formatPercent(n: number): string {
  return (n * 100).toFixed(1).replace(".", ",") + " %";
}

export function formatNumber(n: number): string {
  return NF.format(Math.round(n));
}

export function formatDelta(n: number): string {
  const sign = n >= 0 ? "+" : "−";
  const abs = Math.abs(n * 100);
  return `${sign}${abs.toFixed(1).replace(".", ",")} %`;
}

export function formatValue(
  v: number | string,
  format?: ValueFormat,
): string {
  if (typeof v === "string") return v;
  switch (format) {
    case "currency":
      return formatEUR(v);
    case "percent":
      return formatPercent(v);
    case "ratio":
      return NF_DEC.format(v);
    case "number":
    default:
      return formatNumber(v);
  }
}
