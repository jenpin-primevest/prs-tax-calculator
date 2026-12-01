import { forwardRef } from "react";
import { useCalculator } from "../../context.js";
import { domId } from "../../utils/ids.js";
import { Icon } from "../ui/Icon.jsx";
import { SavingView } from "./SavingView.jsx";
import { TaxView } from "./TaxView.jsx";

/** Result card: "Tax savings" / "My tax" tabs and the calls to action. */
export const ResultCard = forwardRef(function ResultCard({ result, onEnableReliefs }, ref) {
  const { t, state, update, links, track } = useCalculator();
  const tab = state.tab;
  const setTab = (next) => update((s) => { s.tab = next; });
  return (
    <section className="card result-card" id={domId("resultCard")} aria-label="Result" ref={ref}>
      <div className="tabs" role="tablist">
        <button type="button" role="tab" id={domId("tabSave")} aria-controls={domId("viewSave")} aria-selected={tab === "save"} onClick={() => setTab("save")}>{t("tab.save")}</button>
        <button type="button" role="tab" id={domId("tabTax")} aria-controls={domId("viewTax")} aria-selected={tab === "tax"} onClick={() => setTab("tax")}>{t("tab.tax")}</button>
      </div>
      <SavingView result={result} hidden={tab !== "save"} />
      <TaxView result={result} hidden={tab !== "tax"} onEnableReliefs={onEnableReliefs} />
      <div className="cta">
        <a className="btn-primary" href={links.enrol} target="_blank" rel="noopener noreferrer" onClick={() => track("start")}>
          <span>{t("cta.start")}</span><Icon name="arrow" size={18} />
        </a>
        <a className="btn-secondary" href={links.memberPortal} target="_blank" rel="noopener noreferrer" onClick={() => track("find_fund")}>
          <span>{t("cta.find")}</span>
        </a>
      </div>
    </section>
  );
});
