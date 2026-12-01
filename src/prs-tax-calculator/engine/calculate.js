/**
 * Everything the calculator shows, from the user's inputs and a ruleset.
 */
import { bandIndex, taxCharged } from "./tax.js";
import { itemValue, reliefIndex, reliefTotals } from "./reliefs.js";

/**
 * @param {object} inputs  { income, reliefsOn, ded, kids, house }
 * @param {object} rules   an LHDN ruleset (rules/ya2025)
 */
export function calculate(inputs, rules) {
  const { taxSchedule, prsRelief } = rules;
  const relief = inputs.reliefsOn ? reliefTotals(inputs, rules) : null;
  const base = relief ? relief.ci : inputs.income;
  const idx = bandIndex(taxSchedule, base);
  const rate = taxSchedule.bands[idx].rate;

  // Quick estimate (reliefs off): full PRS relief × marginal rate.
  if (!relief) return { relief, base, idx, rate, prs: prsRelief, saving: prsRelief * rate };

  const sp = taxSchedule.rebates.spouse;
  const spouseRebateEligible = itemValue(reliefIndex(rules).items[sp.reliefId], inputs, rules) === sp.requiresRelief;
  const without = taxCharged(taxSchedule, relief.ciWithoutPrs, spouseRebateEligible);
  const withPrs = taxCharged(taxSchedule, relief.ci, spouseRebateEligible);
  return { relief, base, idx, rate, prs: relief.prs, without, withPrs, saving: without.charged - withPrs.charged };
}

/** Income to try when a tax-bracket row is picked: the band's midpoint (rounded to RM1,000). */
export function sampleIncomeForBand(rules, i) {
  const { from, to } = rules.taxSchedule.bands[i];
  return to === Infinity ? from + 500000 : Math.round((from + to) / 2000) * 1000;
}
