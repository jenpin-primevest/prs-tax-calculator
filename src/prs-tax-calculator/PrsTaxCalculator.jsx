import { useCallback, useMemo, useRef } from "react";
import { CalculatorContext } from "./context.js";
import { CURRENT_RULES } from "./rules/index.js";
import { DEFAULT_LINKS, DEFAULT_STORAGE_KEY } from "./config.js";
import { createTranslator } from "./i18n/index.js";
import { calculate, reliefTotals, sampleIncomeForBand } from "./engine/index.js";
import { useCalculatorState } from "./state/useCalculatorState.js";
import { Hero } from "./components/Hero.jsx";
import { IncomeCard } from "./components/IncomeCard.jsx";
import { ReliefSection } from "./components/reliefs/ReliefSection.jsx";
import { ResultCard } from "./components/result/ResultCard.jsx";
import { BracketsTable } from "./components/BracketsTable.jsx";
import { Disclaimer } from "./components/Disclaimer.jsx";
import { StickyBar } from "./components/StickyBar.jsx";

/** Default analytics: Google tag, if the host page has one. */
const gtagEvent = (name, data) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag("event", name, data);
};

/**
 * PRS Tax Savings Calculator — page body only. The host app supplies the header and footer.
 *
 * @param {"en"|"bm"} [props.lang="en"]  language, controlled by the host app (e.g. its header toggle)
 * @param {object}    [props.rules]       LHDN ruleset; defaults to the current year (rules/index.js)
 * @param {object}    [props.links]       override { enrol, memberPortal }
 * @param {(name: string, data: object) => void} [props.onEvent]  analytics hook; defaults to window.gtag
 * @param {string|null} [props.storageKey] browser storage key for inputs; null = don't save
 * @param {string}    [props.className]   extra class on the root element
 */
export default function PrsTaxCalculator({
  lang = "en",
  rules = CURRENT_RULES,
  links,
  onEvent = gtagEvent,
  storageKey = DEFAULT_STORAGE_KEY,
  className = "",
}) {
  const { state, update, clearReliefs } = useCalculatorState(rules, storageKey);
  const resultRef = useRef(null);
  const reliefsRef = useRef(null);

  const t = useMemo(() => createTranslator(lang, rules), [lang, rules]);
  const result = useMemo(() => calculate(state, rules), [state, rules]);
  const totals = useMemo(() => result.relief ?? reliefTotals(state, rules), [result, state, rules]);
  const allLinks = useMemo(() => ({ ...DEFAULT_LINKS, ...links }), [links]);
  const track = useCallback(
    (name) => onEvent?.("tax_calc_" + name, { saving: Math.round(result.saving), reliefs: state.reliefsOn }),
    [onEvent, result.saving, state.reliefsOn],
  );

  const ctx = useMemo(
    () => ({ t, rules, state, update, clearReliefs, links: allLinks, track }),
    [t, rules, state, update, clearReliefs, allLinks, track],
  );

  // Picking a bracket row tries an income in that band (only when reliefs are off).
  const onPickBand = (i) => {
    if (state.reliefsOn) return;
    update((s) => { s.income = sampleIncomeForBand(rules, i); });
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const onEnableReliefs = () => {
    update((s) => { s.reliefsOn = true; });
    requestAnimationFrame(() => reliefsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <CalculatorContext.Provider value={ctx}>
      <div className={("prs-calc " + className).trim()} lang={t.lang === "bm" ? "ms-MY" : "en-MY"}>
        <div className="app-container">
          <Hero />
          <div className="calc-grid">
            <IncomeCard>
              <ReliefSection ref={reliefsRef} totals={totals} />
            </IncomeCard>
            <ResultCard ref={resultRef} result={result} onEnableReliefs={onEnableReliefs} />
          </div>
          <BracketsTable result={result} onPickBand={onPickBand} />
          <Disclaimer />
        </div>
        <StickyBar saving={result.saving} resultRef={resultRef} reliefsRef={reliefsRef} />
      </div>
    </CalculatorContext.Provider>
  );
}
