/**
 * Each ruleset must match its relief table snapshot one-to-one.
 *   YA 2025: rules/ya2025/source/lhdn-tax-relief-ya2025.csv (extracted word for word from LHDN)
 *   YA 2026: rules/ya2026/source/relief-ya2026.csv (LHDN table with the YA 2026 relief changes)
 * YA 2025 wording is checked word for word. YA 2026 limits and claim types are checked.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { YA2025, YA2026 } from "../rules/index.js";
import { reliefIndex } from "../engine/index.js";

// ---- read the LHDN snapshot (CSV with quoted multi-line cells) ----
function parseCSV(txt) {
  txt = txt.replace(/^﻿/, "");
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"' && txt[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && txt[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some(Boolean));
}
const YEARS = [
  ["YA 2025", YA2025, "lhdn-tax-relief-ya2025.csv", 26, {}, true],
  ["YA 2026", YA2026, "relief-ya2026.csv", 27, { "23": { item: "tourism", text: ["d.tourism", "h.tourism"] } }, false],
];

describe.each(YEARS)("%s", (_, rules, csvFile, rowCount, extraRows, wordForWord) => {
  const csvPath = fileURLToPath(new URL(`../rules/${rules.id}/source/${csvFile}`, import.meta.url));
  const LHDN = parseCSV(readFileSync(csvPath, "utf8")).slice(1).map(([no, en, limit, bm]) => ({ no, en, limit, bm }));
  const norm = (x) => x.replace(/\s+/g, " ").trim();
  const lines = (x) => x.split("\n").map(norm).filter(Boolean);
  const amounts = (x) => x.split(/\s|or/).map((v) => +v.replace(/,/g, "")).filter(Boolean);

  // ---- how each LHDN row is represented in the ruleset ----
  const { items, subs } = reliefIndex(rules);
  const child = Object.fromEntries(rules.reliefs.children.map((c) => [c.id, c.amount]));
  const ROWS = {
    "1": { item: "indiv", text: ["d.indiv"] },
    "2": { item: "parents", text: ["d.parents", "d.parents.1", "d.parents.2"] },
    "3": { item: "equip", text: ["d.equip"] },
    "4": { item: "disabled", text: ["d.disabled"] },
    "5": { item: "eduFees", text: ["d.eduFees", "d.eduFees.1", "d.eduFees.2", "d.eduFees.3"] },
    "6": { item: "med6", text: ["d.med6", "d.med6.1", "d.med6.2", "d.med6.3", "d.med6.4"] },
    "7": { item: "med7", text: ["d.med7", "h.med7"] },
    "8": { item: "med8", text: ["d.med8", "h.med8"] },
    "9": { item: "lifestyle", text: ["d.lifestyle", "h.lifestyle"] },
    "10": { item: "sports", text: ["d.sports", "h.sports"] },
    "11": { item: "breast", text: ["d.breast"] },
    "12": { item: "childcare", text: ["d.childcare", ...(rules.text.en["h.childcare"] ? ["h.childcare"] : [])] },
    "13": { item: "sspn", text: ["d.sspn", "h.sspn"] },
    "14": { item: "spouse", text: ["d.spouse"] },
    "15": { item: "spouseDis", text: ["d.spouseDis"] },
    "16a": { child: "u18", text: ["k.u18"] },
    "16b": { child: "pre", text: ["k.pre"] },
    "16b (cont.)": { child: "deg", text: ["k.deg"] },
    "16c": { child: "dis", text: ["k.dis"] },
    "16c (cont.)": { child: "disDeg", text: ["k.disDeg"] },
    "17": { items: ["epf", "life"], text: [...(rules.text.en["r17.head"] ? ["r17.head"] : []), "d.epf", "d.life", ...(rules.text.en["h.life"] ? ["h.life"] : [])] },
    "18": { item: "prs", text: ["d.prs"] },
    "19": { item: "eduMedIns", text: ["d.eduMedIns"] },
    "20": { item: "socso", text: ["d.socso"] },
    "21": { item: "ev", text: ["d.ev", ...(rules.text.en["h.ev"] ? ["h.ev"] : [])] },
    "22": { item: "house", text: ["d.house", "h.house", "hs.limit", "hs.500", "hs.or", "hs.750"] },
    ...extraRows,
  };

  /** Limit(s) the ruleset gives a row, and whether it is entered (restricted) or fixed. */
  function rulesetClaim(map) {
    if (map.child) return { limit: [child[map.child]], kind: "fixed" };
    if (map.items) return { limit: [map.items.reduce((s, id) => s + items[id].cap, 0)], kind: "entered" };
    const it = items[map.item];
    if (it.type === "housing") return { limit: rules.reliefs.housingBands.map((b) => b.cap), kind: "entered" };
    if (it.type === "fixed" || it.type === "check") return { limit: [it.amount], kind: "fixed" };
    return { limit: [it.pool ? rules.reliefs.pools[it.pool] : it.cap], kind: "entered" };
  }

  describe("snapshot", () => {
    it(`has all ${rowCount} rows of the table`, () => {
      expect(LHDN.map((r) => r.no).sort()).toEqual(Object.keys(ROWS).sort());
      expect(LHDN).toHaveLength(rowCount);
    });
  });

  describe("claims match the LHDN table", () => {
    it.each(LHDN.map((r) => [r.no, r]))("row %s: limit and claim type", (no, row) => {
      const claim = rulesetClaim(ROWS[no]);
      expect(claim.limit).toEqual(amounts(row.limit));
      // "(Restricted)" or a stated "Relief Limit" = enter an amount up to the limit; otherwise a fixed amount
      const restricted = /Restricted/.test(row.limit) || /Relief Limit/.test(row.en);
      expect(claim.kind).toBe(restricted ? "entered" : "fixed");
    });

    it("enforces every sub-limit written in the LHDN text", () => {
      const stated = {
        "Complete medical examination (Restricted": subs["parents.2"].cap,
        "upskilling or self-enhancement (Restricted": subs["eduFees.3"].cap,
        "Vaccination for self, spouse and child": subs["med6.3"].cap,
        "Dental examination and treatment (Restricted": subs["med6.4"].cap,
        "Expenses (Restricted to RM1,000) on:": items.med7.cap,
        "for child aged 18 and below:": items.med8.cap,
        "under any written law (Restricted": items.epf.cap,
        "additional voluntary contributions to EPF (Restricted": items.life.cap,
      };
      const all = LHDN.flatMap((r) => lines(r.en));
      const found = all.filter((l) => /Restricted to RM/.test(l));
      expect(found).toHaveLength(Object.keys(stated).length);
      for (const [phrase, cap] of Object.entries(stated)) {
        const line = found.find((l) => l.includes(phrase));
        expect(line, phrase).toBeDefined();
        expect(cap).toBe(+line.match(/RM([\d,]+)/)[1].replace(/,/g, ""));
      }
    });

    it("rows 6–8 share one 10,000 limit", () => {
      expect(rules.reliefs.pools.medical).toBe(10000);
      expect(["med6", "med7", "med8"].every((id) => items[id].pool === "medical")).toBe(true);
    });

    it("has no relief that is not on the LHDN table", () => {
      const mapped = new Set(Object.values(ROWS).flatMap((m) => m.items ?? (m.item ? [m.item] : [])));
      const inRules = Object.keys(items).filter((id) => items[id].type !== "children");
      expect(inRules.filter((id) => !mapped.has(id))).toEqual([]);
      expect(rules.reliefs.children.map((c) => c.id).sort()).toEqual(["deg", "dis", "disDeg", "pre", "u18"]);
    });
  });

  if (wordForWord) describe.each([["en", "en"], ["bm", "bm"]])("wording (%s) is word for word from LHDN", (lang, col) => {
    it.each(LHDN.map((r) => [r.no, r]))("row %s", (no, row) => {
      const app = ROWS[no].text.flatMap((k) => lines(rules.text[lang][k] ?? `<<missing ${k}>>`));
      expect(app.sort()).toEqual(lines(row[col]).sort());
    });

    it("contains no wording that is not on the LHDN table", () => {
      const used = new Set(Object.values(ROWS).flatMap((m) => m.text));
      expect(Object.keys(rules.text[lang]).filter((k) => !used.has(k))).toEqual([]);
    });
  });
});

describe("YA 2026 changes from YA 2025", () => {
  const before = reliefIndex(YA2025), after = reliefIndex(YA2026);
  it("adds the tourism relief and has every YA 2025 relief", () => {
    expect(Object.keys(after.items).filter((id) => !(id in before.items))).toEqual(["tourism"]);
    expect(Object.keys(before.items).filter((id) => !(id in after.items))).toEqual([]);
  });

  it("learning disability (row 8) rises from RM6,000 to RM10,000; tourism (row 23) is RM1,000", () => {
    expect(before.items.med8.cap).toBe(6000);
    expect(after.items.med8.cap).toBe(10000);
    expect(after.items.tourism.cap).toBe(1000);
  });
});

describe("YA 2026 labels", () => {
  // Limits show in the "up to RM…" tag; these two labels also state theirs.
  const keep = ["d.parents.2", "d.eduFees.3"];
  it.each(["en", "bm"])("labels don't repeat \"(Restricted to RM…)\" (%s)", (lang) => {
    const repeated = Object.entries(YA2026.text[lang]).filter(([k, v]) => !keep.includes(k) && /Restricted to RM|Terhad RM/.test(v));
    expect(repeated.map(([k]) => k)).toEqual([]);
  });

  it("has no row 17 heading", () => {
    expect(YA2026.reliefs.groups.find((g) => g.id === "epf").intro).toBeUndefined();
  });
});
