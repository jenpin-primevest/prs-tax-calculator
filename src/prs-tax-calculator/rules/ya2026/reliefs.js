/**
 * Individual tax reliefs — Year of Assessment 2026 (PROVISIONAL).
 * Source: LHDN YA 2025 table + Budget 2026 changes reported by CIMB (snapshot in ./source/relief-ya2026.csv;
 * see ./source/README.md). Replace with LHDN's YA 2026 table once published.
 *
 * Data only — no logic. How each claim works:
 *   fixed    given to everyone (no input)                         e.g. row 1
 *   check    tick box worth a fixed `amount`                      rows without "(Restricted)"
 *   amount   entered amount, capped at `cap`                      rows marked "(Restricted)"
 *   multi    one capped input per numbered sub-item, row capped   rows whose text states sub-limits
 *   children count per child row × amount                         row 16
 *   housing  choose a price band, enter interest up to its limit  row 22 ("Relief Limit")
 * `pool` links rows that share one limit (rows 6–8 each show "10,000 (Restricted)").
 * `groups` is display grouping only; it does not affect any limit.
 * `badge` ("new" | "updated") marks a relief or sub-item that changed from the previous year; it is shown as a pill.
 */
export const PRS_RELIEF = 3000;                     // row 18

export const pools = { medical: 10000 };           // rows 6, 7, 8 share 10,000

export const children = [                          // row 16: amount per child
  { id: "u18", amount: 2000 },                     // 16a
  { id: "pre", amount: 2000 },                     // 16b
  { id: "deg", amount: 8000 },                     // 16b (cont.)
  { id: "dis", amount: 8000 },                     // 16c
  { id: "disDeg", amount: 8000 },                  // 16c (cont.) additional
];

export const housingBands = [                      // row 22 "Relief Limit"
  { id: "500", cap: 7000 },                        // house price up to RM500,000
  { id: "750", cap: 5000 },                        // RM500,001 – RM750,000
];

export const groups = [
  { id: "auto", items: [
    { id: "indiv", row: "1", type: "fixed", amount: 9000 },
    { id: "disabled", row: "4", type: "check", amount: 7000 },
    { id: "eduFees", row: "5", type: "multi", cap: 7000, subs: [
      { id: "eduFees.1", cap: 7000 }, { id: "eduFees.2", cap: 7000 }, { id: "eduFees.3", cap: 2000 }] },
  ] },
  { id: "medical", items: [
    { id: "parents", row: "2", type: "multi", cap: 8000, subs: [
      { id: "parents.1", cap: 8000 }, { id: "parents.2", cap: 1000 }] },
    { id: "equip", row: "3", type: "amount", cap: 6000 },
    { id: "med6", row: "6", type: "multi", cap: 10000, pool: "medical", subs: [
      { id: "med6.1", cap: 10000 }, { id: "med6.2", cap: 10000 }, { id: "med6.3", cap: 1000, badge: "updated" }, { id: "med6.4", cap: 1000 }] },
    { id: "med7", row: "7", type: "amount", cap: 1000, pool: "medical" },
    { id: "med8", row: "8", type: "amount", cap: 10000, pool: "medical", badge: "updated" },
  ] },
  { id: "lifestyle", items: [
    { id: "lifestyle", row: "9", type: "amount", cap: 2500 },
    { id: "sports", row: "10", type: "amount", cap: 1000 },
    { id: "breast", row: "11", type: "amount", cap: 1000 },
    { id: "tourism", row: "23", type: "amount", cap: 1000, badge: "new" },
  ] },
  { id: "family", items: [
    { id: "childcare", row: "12", type: "amount", cap: 3000, badge: "updated" },
    { id: "sspn", row: "13", type: "amount", cap: 8000 },
    { id: "spouse", row: "14", type: "amount", cap: 4000 },
    { id: "spouseDis", row: "15", type: "check", amount: 6000 },
    { id: "kids", row: "16", type: "children" },
  ] },
  { id: "epf", intro: "r17.head", items: [
    { id: "epf", row: "17 (1)", type: "amount", cap: 4000, estimate: "epf" },
    { id: "life", row: "17 (2)", type: "amount", cap: 3000, badge: "updated" },
    { id: "prs", row: "18", type: "amount", cap: PRS_RELIEF, preset: PRS_RELIEF, isPrs: true },
    { id: "eduMedIns", row: "19", type: "amount", cap: 4000 },
    { id: "socso", row: "20", type: "amount", cap: 350, estimate: "socso" },
  ] },
  { id: "home", items: [
    { id: "house", row: "22", type: "housing" },
    { id: "ev", row: "21", type: "amount", cap: 2500, badge: "updated" },
  ] },
];
