/**
 * Income tax from chargeable income, using a ruleset's tax schedule.
 * Pure functions — no React, no DOM, no hard-coded rates.
 */

/** Index of the band that chargeable income falls into. */
export const bandIndex = (schedule, ci) => schedule.bands.findIndex((b) => ci <= b.to);

/** Tax per band for a chargeable income, skipping bands it doesn't reach. */
export const taxTiers = (schedule, ci) =>
  schedule.bands
    .map((b, i) => ({ i, rate: b.rate, portion: Math.max(0, Math.min(ci, b.to) - b.from) }))
    .filter((x) => x.portion > 0)
    .map((x) => ({ ...x, tax: x.portion * x.rate }));

/**
 * Income tax, rebates and tax charged (zakat, tax credits and PCB are out of scope).
 * @param {object} schedule   ruleset.taxSchedule
 * @param {number} ci         chargeable income
 * @param {boolean} spouseRebateEligible  husband/wife relief claimed in full
 */
export function taxCharged(schedule, ci, spouseRebateEligible) {
  const { rebates } = schedule;
  const incomeTax = taxTiers(schedule, ci).reduce((sum, x) => sum + x.tax, 0);
  const self = ci > 0 && ci <= rebates.incomeLimit ? rebates.self : 0;
  const spouse = spouseRebateEligible && self ? rebates.spouse.amount : 0;
  return { ci, incomeTax, rebate: self + spouse, charged: Math.max(0, incomeTax - self - spouse) };
}
