import { describe, expect, it } from "vitest";
import { PRESETS, SCENARIOS, breakEvenCpa, compare, currentOutcome } from "@/lib/growthModel";

describe("growth model", () => {
  const egp = PRESETS.EGP;

  it("counts product cost, ad spend and refused orders in profit", () => {
    const now = currentOutcome(egp);
    expect(Math.round(now.netProfit)).toBe(10625);
  });

  it("breaks even exactly at the break-even cost per order", () => {
    const atLimit = currentOutcome({ ...egp, cpa: breakEvenCpa(egp) });
    expect(Math.abs(atLimit.netProfit)).toBeLessThan(0.001);
  });

  it("breakdown adds up to the extra profit in every preset and scenario", () => {
    for (const inputs of Object.values(PRESETS)) {
      for (const scenario of Object.values(SCENARIOS)) {
        const c = compare(inputs, scenario);
        const { ads, delivery, customers } = c.breakdown;
        expect(ads + delivery + customers).toBeCloseTo(c.extraProfit, 6);
        expect(c.extraProfit).toBeGreaterThan(0);
      }
    }
  });

  it("never pushes delivery above the cap or below the current rate", () => {
    const high = compare({ ...egp, deliveryRate: 0.98 }, SCENARIOS.ambitious);
    expect(high.breakdown.delivery).toBeCloseTo(0, 6);
  });
});
