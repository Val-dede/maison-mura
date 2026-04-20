import { subDays, subYears } from "./dates";

export type PersistedFilters = {
  dateRange:
    | { from: string; to: string }
    | "last-30d"
    | "last-year"
    | "all";
};

export type ResolvedFilters = {
  dateRange: { from: Date; to: Date };
  prevDateRange: { from: Date; to: Date };
};

export function resolveFilters(
  raw: PersistedFilters,
  now: Date = new Date(),
): ResolvedFilters {
  const dateRange = resolveDateRange(raw.dateRange, now);
  const prevDateRange = rollPreviousPeriod(dateRange);
  return { dateRange, prevDateRange };
}

function resolveDateRange(
  raw: PersistedFilters["dateRange"],
  now: Date,
): { from: Date; to: Date } {
  if (raw === "last-30d") return { from: subDays(now, 30), to: now };
  if (raw === "last-year") return { from: subYears(now, 1), to: now };
  if (raw === "all") return { from: new Date(2000, 0, 1), to: now };
  return { from: new Date(raw.from), to: new Date(raw.to) };
}

function rollPreviousPeriod(r: {
  from: Date;
  to: Date;
}): { from: Date; to: Date } {
  const span = r.to.getTime() - r.from.getTime();
  return {
    from: new Date(r.from.getTime() - span - 1),
    to: new Date(r.from.getTime() - 1),
  };
}
