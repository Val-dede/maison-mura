import { describe, it, expect } from "vitest";
import { kpiList } from "@/kpis";
import { miniData } from "../fixtures/mini-data";

const filters = {
  dateRange: {
    from: new Date("2024-01-01"),
    to: new Date("2024-12-31"),
  },
  prevDateRange: {
    from: new Date("2023-01-01"),
    to: new Date("2023-12-31"),
  },
};

describe("KPIs smoke", () => {
  for (const kpi of kpiList()) {
    it(`${kpi.id} computes without error`, () => {
      const r = kpi.compute(miniData, filters);
      expect(r.primary).toBeDefined();
    });
  }
});
