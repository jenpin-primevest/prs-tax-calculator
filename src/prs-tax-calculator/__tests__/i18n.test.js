import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { YA2025, YA2026 } from "../rules/index.js";
import { createTranslator, UI_TEXT } from "../i18n/index.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const files = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? (f === "__tests__" ? [] : files(p)) : /\.jsx?$/.test(f) ? [p] : [];
});
// every complete literal key passed to t("…") in the module (not prefixes like t("d." + id))
const usedKeys = [...new Set(files(root).flatMap((f) => [...readFileSync(f, "utf8").matchAll(/\bt\("([a-zA-Z0-9.]+)"\s*[),]/g)].map((m) => m[1])))];
describe.each([["YA 2025", YA2025], ["YA 2026", YA2026]])("%s", (_, rules) => {
  // keys built from the ruleset at runtime
  const items = rules.reliefs.groups.flatMap((g) => g.items);
  const dynamicKeys = [
    ...rules.reliefs.groups.map((g) => "g." + g.id),
    ...rules.reliefs.groups.filter((g) => g.intro).map((g) => g.intro),
    ...items.filter((it) => !["children", "housing"].includes(it.type)).map((it) => "d." + it.id),
    ...items.flatMap((it) => it.subs ?? []).map((sb) => "d." + sb.id),
    ...items.filter((it) => it.estimate).map((it) => "rl.auto." + it.estimate),
    ...["new", "updated"].map((kind) => "rl.badge." + kind),
    ...rules.reliefs.children.map((c) => "k." + c.id),
    ...rules.reliefs.housingBands.map((b) => "hs." + b.id),
  ];

  describe("interface text", () => {
    it("English and BM have the same keys", () => {
      expect(Object.keys(UI_TEXT.bm).sort()).toEqual(Object.keys(UI_TEXT.en).sort());
      expect(Object.keys(rules.text.bm).sort()).toEqual(Object.keys(rules.text.en).sort());
    });

    it.each(["en", "bm"])("every key the components use exists (%s)", (lang) => {
      const t = createTranslator(lang, rules);
      expect(usedKeys.length).toBeGreaterThan(30);
      expect(usedKeys.filter((k) => !t.has(k))).toEqual([]);
    });

    it.each(["en", "bm"])("every relief, sub-item, child row and option has text (%s)", (lang) => {
      const t = createTranslator(lang, rules);
      expect(dynamicKeys.filter((k) => !t.has(k))).toEqual([]);
    });

    it("fills {prs} and {ya} from the ruleset", () => {
      const t = createTranslator("en", rules);
      expect(t("r.eyebrow")).toBe("Contribute RM3,000 in PRS and pay");
      expect(t("tv.foot")).toContain("YA " + rules.yearOfAssessment);
      expect(Object.values(UI_TEXT.en).join(" ")).not.toMatch(/RM3,000|2025|2026/);   // no hard-coded year or PRS limit
    });
  });
});
