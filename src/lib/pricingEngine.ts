import { DbPricingRule, PricingTargetType } from "./adminTypes";

export interface PriceResolutionInput {
  basePrice: number;
  targetType: PricingTargetType;
  targetId: string;
  date: string; // YYYY-MM-DD
  rules: DbPricingRule[];
}

export interface PriceResolutionResult {
  basePrice: number;
  effectivePrice: number;
  appliedRule: DbPricingRule | null;
  dayOfWeek: number;
  deltaInr: number;
}

/**
 * Resolves the effective dynamic price for a given room or package on a specific date.
 * Matches active rules by target_type, target_id (exact match OR null wildcard),
 * inclusive date range, and day of week (0=Sun..6=Sat).
 * Highest priority wins; ties prefer exact target_id match over wildcard.
 */
export function resolveEffectivePrice({
  basePrice,
  targetType,
  targetId,
  date,
  rules,
}: PriceResolutionInput): PriceResolutionResult {
  const parsed = new Date(`${date}T12:00:00`);
  const dayOfWeek = Number.isNaN(parsed.getTime()) ? 0 : parsed.getDay();

  const matching = rules
    .filter((rule) => {
      if (!rule.is_active) return false;
      if (rule.target_type !== targetType) return false;
      if (rule.target_id !== null && rule.target_id !== targetId) return false;
      if (date < rule.start_date || date > rule.end_date) return false;
      if (rule.days_of_week.length > 0 && !rule.days_of_week.includes(dayOfWeek)) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      // Prefer exact target_id match over wildcard (null)
      const aExact = a.target_id === targetId ? 1 : 0;
      const bExact = b.target_id === targetId ? 1 : 0;
      return bExact - aExact;
    });

  const winner = matching[0] ?? null;

  let effectivePrice = basePrice;
  if (winner) {
    switch (winner.adjustment_type) {
      case "override_price":
        effectivePrice = Number(winner.adjustment_value);
        break;
      case "multiplier":
        effectivePrice = Math.round(basePrice * Number(winner.adjustment_value));
        break;
      case "flat_add":
        effectivePrice = Math.round(basePrice + Number(winner.adjustment_value));
        break;
    }
  }

  effectivePrice = Math.max(0, Math.round(effectivePrice));

  return {
    basePrice,
    effectivePrice,
    appliedRule: winner,
    dayOfWeek,
    deltaInr: effectivePrice - basePrice,
  };
}

export const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
