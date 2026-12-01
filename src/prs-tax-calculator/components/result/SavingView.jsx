import { useCalculator } from "../../context.js";
import { useCountUp } from "../../hooks/useCountUp.js";
import { bandLabel, fmt, pct, rm } from "../../utils/format.js";
import { domId } from "../../utils/ids.js";
import { Icon } from "../ui/Icon.jsx";

/** "Tax savings" tab: how much less tax PRS means, and the net cost. */
export function SavingView({ result, hidden }) {
  const { t, rules } = useCalculator();
  const { relief, base, idx, rate, prs, saving, without } = result;
  const cost = prs - saving;
  const savePct = prs > 0 ? (saving / prs) * 100 : 0;
  const bigRef = useCountUp(saving, rm);
  const noTax = relief ? without.charged <= 0 : rate === 0;
  const costLine = !prs ? t("r.noPrs") : t(saving > 0 ? "r.costLine" : "r.costZero", { p: fmt(prs), n: fmt(cost) });

  return (
    <div id={domId("viewSave")} role="tabpanel" aria-labelledby={domId("tabSave")} aria-live="polite" hidden={hidden}>
      <div className="eyebrow">{t("r.eyebrow")}</div>
      <div className="headline"><span className="big" ref={bigRef}>RM 0</span><span className="big-sub">{t("r.bigSub")}</span></div>
      {/* costLine comes only from our own copy (bold amount); no user input reaches it */}
      <p className="cost-line" dangerouslySetInnerHTML={{ __html: costLine }} />
      <div className="split-bar" role="img" aria-label={`${t("r.taxSaved")} ${rm(saving)}, ${t("r.cost")} ${rm(cost)}`}>
        <i className="s-save" style={{ width: savePct + "%" }}></i>
        <i className="s-cost" style={{ width: (prs > 0 ? 100 - savePct : 0) + "%" }}></i>
      </div>
      <div className="split-legend">
        <span><i className="dot s-save"></i><span>{t("r.taxSaved")}</span> <b>{rm(saving)}</b></span>
        <span><i className="dot s-cost"></i><span>{t("r.cost")}</span> <b>{rm(cost)}</b></span>
      </div>
      <div>
        {noTax && <div className="note"><Icon name="info" size={18} /><div>{t(relief ? "r.zeroRelief" : "r.zero")}</div></div>}
      </div>
      <div className="rate-row">
        <span className="rate-text">
          <b>{t("r.rate")}</b><span className="rate-sep"> · </span>
          <span>{relief ? t("r.rateSubRelief", { ci: fmt(base) }) : t("r.rateSub", { band: bandLabel(t, rules.taxSchedule, idx) })}</span>
        </span>
        <strong>{pct(rate)}</strong>
      </div>
    </div>
  );
}
