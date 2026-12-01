/**
 * Quick estimates behind the auto-fill buttons. These are calculator conveniences,
 * not LHDN rules — results are still capped by the ruleset's relief limits.
 */
export const estimates = {
  /** EPF employee share: 11% of income. */
  epf: (income, cap) => Math.min(cap, Math.round(income * 0.11)),
  /** SOCSO + EIS employee share ≈ 0.7% of wages, wage ceiling RM6,000 a month. */
  socso: (income, cap) => Math.min(cap, Math.round(Math.min(income / 12, 6000) * 12 * 0.007)),
};
