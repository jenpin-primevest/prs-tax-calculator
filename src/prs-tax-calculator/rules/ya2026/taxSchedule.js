/**
 * Income tax schedule and rebates for a resident individual — Year of Assessment 2026.
 * Unchanged from YA 2025 (Budget 2026 did not change resident rates or rebates).
 * Source: LHDN "Kalkulator Cukai Tahun Taksiran 2025" (rates table and rebate cells D1–D2).
 * The LHDN Tax Relief page does not cover rates or rebates.
 */
export default {
  /** Each band taxes the slice of chargeable income in (from, to] at `rate`. */
  bands: [
    { from: 0, to: 5000, rate: 0 },
    { from: 5000, to: 20000, rate: 0.01 },
    { from: 20000, to: 35000, rate: 0.03 },
    { from: 35000, to: 50000, rate: 0.06 },
    { from: 50000, to: 70000, rate: 0.11 },
    { from: 70000, to: 100000, rate: 0.19 },
    { from: 100000, to: 400000, rate: 0.25 },
    { from: 400000, to: 600000, rate: 0.26 },
    { from: 600000, to: 2000000, rate: 0.28 },
    { from: 2000000, to: Infinity, rate: 0.30 },
  ],
  rebates: {
    /** Rebate applies when chargeable income is above 0 and at most this amount. */
    incomeLimit: 35000,
    self: 400,
    /** Spouse rebate: only when the husband/wife relief is claimed in full (calculator cell D2). */
    spouse: { amount: 400, reliefId: "spouse", requiresRelief: 4000 },
  },
};
