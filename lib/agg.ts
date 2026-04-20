export function sum<T>(items: T[], fn: (t: T) => number): number {
  let s = 0;
  for (const it of items) s += fn(it);
  return s;
}

export function average<T>(items: T[], fn: (t: T) => number): number {
  return items.length === 0 ? 0 : sum(items, fn) / items.length;
}

export function groupBy<T, K extends string | number>(
  items: T[],
  keyFn: (t: T) => K,
): Map<K, T[]> {
  const m = new Map<K, T[]>();
  for (const it of items) {
    const k = keyFn(it);
    const arr = m.get(k);
    if (arr) arr.push(it);
    else m.set(k, [it]);
  }
  return m;
}

export function topN<T>(items: T[], fn: (t: T) => number, n: number): T[] {
  return [...items].sort((a, b) => fn(b) - fn(a)).slice(0, n);
}

export function percentChange(current: number, previous: number): number {
  if (previous === 0) return current === 0 ? 0 : 1;
  return (current - previous) / previous;
}

export function inPeriod<T>(
  range: { from: Date; to: Date },
  field: keyof T,
) {
  return (item: T): boolean => {
    const v = item[field] as unknown;
    if (!(v instanceof Date)) return false;
    const t = v.getTime();
    return t >= range.from.getTime() && t <= range.to.getTime();
  };
}
