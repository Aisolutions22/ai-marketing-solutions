/**
 * The profit model behind the calculator and the control-room demo.
 * Profit is counted after product cost, ad spend and refused deliveries,
 * so a high ROAS can never hide a loss. Every uplift is an assumption the
 * visitor can see, not a client result.
 */

export type Currency = "EGP" | "SAR" | "USD";
export type ScenarioKey = "conservative" | "expected" | "ambitious";

export interface StoreInputs {
  /** Monthly ad spend */
  adSpend: number;
  /** Ad cost per order placed (CPA) */
  cpa: number;
  /** Average order value */
  aov: number;
  /** Gross margin before ads, 0-1 */
  margin: number;
  /** Share of orders delivered and paid, 0-1 */
  deliveryRate: number;
  /** Cost of one refused or returned order */
  returnCost: number;
}

export interface Scenario {
  /** Relative cut in cost per order */
  cpaCut: number;
  /** Percentage points added to the delivery rate, 0-1 */
  deliveryLift: number;
  /** Extra orders recovered from abandoned carts, relative to ad orders */
  cartRecovery: number;
  /** Extra delivered orders from returning customers, relative to delivered orders */
  repeatOrders: number;
}

export const SCENARIOS: Record<ScenarioKey, Scenario> = {
  conservative: { cpaCut: 0.05, deliveryLift: 0.03, cartRecovery: 0.01, repeatOrders: 0.02 },
  expected: { cpaCut: 0.1, deliveryLift: 0.05, cartRecovery: 0.02, repeatOrders: 0.04 },
  ambitious: { cpaCut: 0.15, deliveryLift: 0.07, cartRecovery: 0.04, repeatOrders: 0.06 },
};

export const MAX_DELIVERY_RATE = 0.95;

export const PRESETS: Record<Currency, StoreInputs> = {
  EGP: { adSpend: 50000, cpa: 180, aov: 750, margin: 0.45, deliveryRate: 0.7, returnCost: 60 },
  SAR: { adSpend: 10000, cpa: 45, aov: 220, margin: 0.45, deliveryRate: 0.75, returnCost: 25 },
  USD: { adSpend: 3000, cpa: 14, aov: 55, margin: 0.45, deliveryRate: 0.8, returnCost: 5 },
};

export interface Outcome {
  orders: number;
  delivered: number;
  refused: number;
  revenue: number;
  netProfit: number;
  roas: number;
}

function outcomeFrom(i: StoreInputs, orders: number, deliveryRate: number, repeatShare: number): Outcome {
  const fromAds = orders * deliveryRate;
  const delivered = fromAds * (1 + repeatShare);
  const refused = orders - fromAds;
  const revenue = delivered * i.aov;
  const netProfit = revenue * i.margin - i.adSpend - refused * i.returnCost;
  return { orders, delivered, refused, revenue, netProfit, roas: i.adSpend > 0 ? revenue / i.adSpend : 0 };
}

export function currentOutcome(i: StoreInputs): Outcome {
  return outcomeFrom(i, i.cpa > 0 ? i.adSpend / i.cpa : 0, i.deliveryRate, 0);
}

/** Highest cost per order that still breaks even. */
export function breakEvenCpa(i: StoreInputs): number {
  return Math.max(0, i.deliveryRate * i.aov * i.margin - (1 - i.deliveryRate) * i.returnCost);
}

export interface Comparison {
  now: Outcome;
  withSystem: Outcome;
  /** Where the extra monthly profit comes from, in order of application */
  breakdown: { ads: number; delivery: number; customers: number };
  extraProfit: number;
}

export function compare(i: StoreInputs, s: Scenario): Comparison {
  const now = currentOutcome(i);
  const newCpa = i.cpa * (1 - s.cpaCut);
  const adOrders = newCpa > 0 ? i.adSpend / newCpa : 0;
  const newDelivery = Math.max(i.deliveryRate, Math.min(MAX_DELIVERY_RATE, i.deliveryRate + s.deliveryLift));

  const afterAds = outcomeFrom(i, adOrders, i.deliveryRate, 0);
  const afterDelivery = outcomeFrom(i, adOrders, newDelivery, 0);
  const withSystem = outcomeFrom(i, adOrders * (1 + s.cartRecovery), newDelivery, s.repeatOrders);

  return {
    now,
    withSystem,
    breakdown: {
      ads: afterAds.netProfit - now.netProfit,
      delivery: afterDelivery.netProfit - afterAds.netProfit,
      customers: withSystem.netProfit - afterDelivery.netProfit,
    },
    extraProfit: withSystem.netProfit - now.netProfit,
  };
}
