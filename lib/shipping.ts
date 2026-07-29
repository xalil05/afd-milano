interface ShippingRule {
  threshold: number;
  standardRate: number;
  expressRate: number;
  freeShipping: boolean;
}

const SHIPPING_RULES: Record<string, ShippingRule> = {
  FR: { threshold: 80, standardRate: 5.90, expressRate: 9.90, freeShipping: true },
  BE: { threshold: 100, standardRate: 7.90, expressRate: 12.90, freeShipping: true },
  DE: { threshold: 100, standardRate: 7.90, expressRate: 12.90, freeShipping: true },
  IT: { threshold: 100, standardRate: 7.90, expressRate: 12.90, freeShipping: true },
  ES: { threshold: 100, standardRate: 7.90, expressRate: 12.90, freeShipping: true },
  PT: { threshold: 100, standardRate: 7.90, expressRate: 12.90, freeShipping: true },
  NL: { threshold: 100, standardRate: 7.90, expressRate: 12.90, freeShipping: true },
};

export function calculateShipping(
  subtotal: number,
  country: string = "FR",
  method: "standard" | "express" = "standard"
): { cost: number; free: boolean } {
  const rule = SHIPPING_RULES[country] || SHIPPING_RULES["FR"];

  if (rule.freeShipping && subtotal >= rule.threshold) {
    return { cost: 0, free: true };
  }

  return {
    cost: method === "express" ? rule.expressRate : rule.standardRate,
    free: false,
  };
}
