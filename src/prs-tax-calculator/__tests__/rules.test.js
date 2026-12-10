/**
 * The ruleset must match its relief table (rules/<year>/source/relief-<year>.csv) row for row:
 * same limit, same claim type, sub-limits enforced, and no relief that is not in the table.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { CURRENT_RULES as rules } from "../rules/index.js";
import { reliefIndex } from "../engine/index.js";

/** Parses CSV with quoted, multi-line cells into rows of strings. */
function parseCSV(txt) {
  txt = txt.replace(/^﻿/, "");
  const rows = []; let row = [], cell = "", quoted = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (quoted) { if (c === '"' && txt[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && txt[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some(Boolean));
}

const csvPath = fileURLToPath(new URL(`../rules/${rules.id}/source/relief-${rules.id}.csv`, import.meta.url));
const TABLE = parseCSV(readFileSync(csvPath, "utf8")).slice(1).map(([no, en, limit]) => ({ no, en, limit }));
const amounts = (limit) => limit.split(/\s|or/).map((v) => +v.replace(/,/g, "")).filter(Boolean);

const { items, subs } = reliefIndex(rules);
const childAmount = Object.fromEntries(rules.reliefs.children.map((c) => [c.id, c.amount]));

/** Where each table row lives in the ruleset: one relief item, several items, or a child row. */
const ROWS = {
  "1": { item: "indiv" }, "2": { item: "parents" }, "3": { item: "equip" }, "4": { item: "disabled" },
  "5": { item: "eduFees" }, "6": { item: "med6" }, "7": { item: "med7" }, "8": { item: "med8" },
  "9": { item: "lifestyle" }, "10": { item: "sports" }, "11": { item: "breast" }, "12": { item: "childcare" },
  "13": { item: "sspn" }, "14": { item: "spouse" }, "15": { item: "spouseDis" },
  "16a": { child: "u18" }, "16b": { child: "pre" }, "16b (cont.)": { child: "deg" },
  "16c": { child: "dis" }, "16c (cont.)": { child: "disDeg" },
  "17": { items: ["epf", "life"] }, "18": { item: "prs" }, "19": { item: "eduMedIns" }, "20": { item: "socso" },
  "21": { item: "ev" }, "22": { item: "house" }, "23": { item: "tourism" },
};

/** The limit(s) the ruleset gives a row, and whether the user enters an amount or gets a fixed one. */
function claimOf(row) {
  if (row.child) return { limit: [childAmount[row.child]], kind: "fixed" };
  if (row.items) return { limit: [row.items.reduce((sum, id) => sum + items[id].cap, 0)], kind: "entered" };
  const it = items[row.item];
  if (it.type === "housing") return { limit: rules.reliefs.housingBands.map((b) => b.cap), kind: "entered" };
  if (it.type === "fixed" || it.type === "check") return { limit: [it.amount], kind: "fixed" };
  return { limit: [it.pool ? rules.reliefs.pools[it.pool] : it.cap], kind: "entered" };
}

describe(`relief table, YA ${rules.yearOfAssessment}`, () => {
  it("every row of the table is in the ruleset", () => {
    expect(TABLE.map((r) => r.no).sort()).toEqual(Object.keys(ROWS).sort());
  });

  it.each(TABLE.map((r) => [r.no, r]))("row %s: limit and claim type", (no, row) => {
    const claim = claimOf(ROWS[no]);
    expect(claim.limit).toEqual(amounts(row.limit));
    // "(Restricted)" or a stated "Relief Limit" means the user enters an amount up to the limit.
    const entered = /Restricted/.test(row.limit) || /Relief Limit/.test(row.en);
    expect(claim.kind).toBe(entered ? "entered" : "fixed");
  });

  it("enforces every sub-limit stated in the table", () => {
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
    const lines = TABLE.flatMap((r) => r.en.split("\n")).filter((l) => /Restricted to RM/.test(l));
    expect(lines).toHaveLength(Object.keys(stated).length);
    for (const [phrase, cap] of Object.entries(stated)) {
      const line = lines.find((l) => l.includes(phrase));
      expect(line, phrase).toBeDefined();
      expect(cap).toBe(+line.match(/RM([\d,]+)/)[1].replace(/,/g, ""));
    }
  });

  it("rows 6–8 share one RM10,000 limit", () => {
    expect(rules.reliefs.pools.medical).toBe(10000);
    expect(["med6", "med7", "med8"].every((id) => items[id].pool === "medical")).toBe(true);
  });

  it("has no relief that is not in the table", () => {
    const mapped = new Set(Object.values(ROWS).flatMap((r) => r.items ?? (r.item ? [r.item] : [])));
    const inRules = Object.keys(items).filter((id) => items[id].type !== "children");
    expect(inRules.filter((id) => !mapped.has(id))).toEqual([]);
    expect(rules.reliefs.children.map((c) => c.id).sort()).toEqual(Object.keys(childAmount).sort());
  });
});

describe("relief labels", () => {
  // Each field shows its limit in an "up to RM…" tag, so labels don't repeat it; these two state a sub-limit.
  const statesSubLimit = ["d.parents.2", "d.eduFees.3"];

  it.each(["en", "bm"])("don't repeat the limit (%s)", (lang) => {
    const repeated = Object.entries(rules.text[lang])
      .filter(([key, text]) => !statesSubLimit.includes(key) && /Restricted to RM|Terhad RM/.test(text));
    expect(repeated.map(([key]) => key)).toEqual([]);
  });
});
