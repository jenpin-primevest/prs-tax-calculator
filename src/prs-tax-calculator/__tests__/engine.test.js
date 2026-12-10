import { describe, expect, it } from "vitest";
import { CURRENT_RULES as rules } from "../rules/index.js";
import { calculate, reliefTotals, sampleIncomeForBand, taxCharged, taxTiers } from "../engine/index.js";
import { initialState } from "../state/model.js";

const schedule = rules.taxSchedule;
const inputs = (over = {}) => ({ ...initialState(rules), reliefsOn: true, income: 120000, ...over, ded: { prs: 0, ...over.ded } });
const reliefsExceptIndividual = (over) => reliefTotals(inputs(over), rules).reliefs - 9000;

describe("tax schedule (LHDN Kalkulator Cukai)", () => {
  // "Cukai ke atas yang pertama" column of the LHDN calculator's rate table
  it.each([[5000, 0], [20000, 150], [35000, 600], [50000, 1500], [70000, 3700], [100000, 9400], [400000, 84400], [600000, 136400], [2000000, 528400]])(
    "tax on the first RM%i is RM%i", (ci, expected) => {
      expect(taxTiers(schedule, ci).reduce((s, x) => s + x.tax, 0)).toBeCloseTo(expected, 6);
    });

  it("gives the RM400 rebate up to RM35,000 chargeable income only", () => {
    expect(taxCharged(schedule, 35000, false).rebate).toBe(400);
    expect(taxCharged(schedule, 35001, false).rebate).toBe(0);
    expect(taxCharged(schedule, 0, false).rebate).toBe(0);
  });

  it("adds the RM400 spouse rebate only with the full RM4,000 spouse relief", () => {
    const tax = (spouse) => calculate(inputs({ income: 30000, ded: { spouse } }), rules).withPrs.rebate;
    expect(tax(4000)).toBe(800);
    expect(tax(2500)).toBe(400);
  });

  it("never charges negative tax", () => {
    expect(taxCharged(schedule, 10000, true).charged).toBe(0);
  });
});

describe("reliefs", () => {
  it.each([
    ["row 2: 8,000 + exam 1,000 -> 8,000", { ded: { "parents.1": 8000, "parents.2": 1000 } }, 8000],
    ["row 2: exam capped at 1,000", { ded: { "parents.2": 5000 } }, 1000],
    ["row 5: upskilling capped at 2,000", { ded: { "eduFees.3": 5000 } }, 2000],
    ["row 5: row capped at 7,000", { ded: { "eduFees.1": 6000, "eduFees.3": 2000 } }, 7000],
    ["row 6: vaccination capped at 1,000", { ded: { "med6.3": 3000 } }, 1000],
    ["row 7: capped at 1,000", { ded: { med7: 4000 } }, 1000],
    ["row 8: capped at 10,000", { ded: { med8: 12000 } }, 10000],
    ["rows 6–8: share 10,000", { ded: { "med6.1": 9000, med7: 1000, med8: 6000 } }, 10000],
    ["row 14: alimony below 4,000", { ded: { spouse: 2500 } }, 2500],
    ["row 16c + additional", { kids: { u18: 0, pre: 0, deg: 0, dis: 1, disDeg: 1 } }, 16000],
    ["row 17: EPF 4,000 + life 3,000", { ded: { epf: 5000, life: 5000 } }, 7000],
    ["row 22: price band limit", { house: { band: "750", amt: 9000 } }, 5000],
    ["row 23: tourism capped at 1,000", { ded: { tourism: 1500 } }, 1000],
  ])("%s", (_, over, expected) => {
    expect(reliefsExceptIndividual(over)).toBe(expected);
  });

  it("counts PRS separately so the saving can be measured", () => {
    const r = reliefTotals(inputs({ income: 100000, ded: { prs: 3000 } }), rules);
    expect(r.ciWithoutPrs - r.ci).toBe(3000);
  });
});

describe("calculate()", () => {
  it("quick estimate (reliefs off) = RM3,000 × marginal rate", () => {
    const r = calculate({ ...initialState(rules), income: 75000 }, rules);
    expect(r.rate).toBe(0.19);
    expect(r.saving).toBeCloseTo(570, 6);
  });

  it("with reliefs: saving = tax without PRS − tax with PRS", () => {
    const r = calculate(inputs({ income: 75000, ded: { prs: 3000 } }), rules);
    expect(r.relief.ci).toBe(63000);
    expect(r.saving).toBeCloseTo(r.without.charged - r.withPrs.charged, 6);
    expect(r.saving).toBeCloseTo(330, 6);
  });

  it("picks a sample income inside the chosen tax band", () => {
    schedule.bands.forEach((b, i) => {
      const income = sampleIncomeForBand(rules, i);
      expect(income > b.from && income <= b.to).toBe(true);
    });
  });
});
