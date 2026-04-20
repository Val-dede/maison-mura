import { describe, it, expect } from "vitest";
import {
  sum,
  average,
  groupBy,
  topN,
  percentChange,
  inPeriod,
} from "@/lib/agg";

describe("agg", () => {
  it("sum", () => expect(sum([{ v: 1 }, { v: 2 }], (x) => x.v)).toBe(3));
  it("average empty", () =>
    expect(average([], (x: number) => x)).toBe(0));
  it("average", () => expect(average([2, 4, 6], (x) => x)).toBe(4));
  it("groupBy", () => {
    const m = groupBy([{ k: "a" }, { k: "b" }, { k: "a" }], (x) => x.k);
    expect(m.get("a")?.length).toBe(2);
    expect(m.get("b")?.length).toBe(1);
  });
  it("topN", () => {
    const r = topN([{ v: 1 }, { v: 3 }, { v: 2 }], (x) => x.v, 2);
    expect(r.map((x) => x.v)).toEqual([3, 2]);
  });
  it("percentChange", () => {
    expect(percentChange(110, 100)).toBeCloseTo(0.1);
    expect(percentChange(0, 0)).toBe(0);
    expect(percentChange(10, 0)).toBe(1);
  });
  it("inPeriod", () => {
    const f = inPeriod<{ d: Date }>(
      { from: new Date(2024, 0, 1), to: new Date(2024, 11, 31) },
      "d",
    );
    expect(f({ d: new Date(2024, 5, 1) })).toBe(true);
    expect(f({ d: new Date(2023, 5, 1) })).toBe(false);
  });
});
