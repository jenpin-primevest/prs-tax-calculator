import { useCalculator } from "../../context.js";
import { taxTiers } from "../../engine/index.js";
import { fmt, pct, rm, rm2, tierColor } from "../../utils/format.js";
import { domId } from "../../utils/ids.js";
import { Icon } from "../ui/Icon.jsx";

function Teaser({ onEnableReliefs }) {
  const { t } = useCalculator();
  return (
    <div className="tv-teaser">
      <span className="icon-tile"><Icon name="calc" size={22} /></span>
      <div className="tv-teaser-title">{t("tv.teaserTitle")}</div>
      <div className="tv-teaser-sub">{t("tv.teaserSub")}</div>
      <button type="button" className="btn-secondary btn-sm" onClick={onEnableReliefs}>{t("rl.title")}</button>
    </div>
  );
}

/** Tax on the reliefs entered (PRS included): band breakdown, rebate, tax charged. */
function Breakdown({ tax }) {
  const { t, rules } = useCalculator();
  const label = tax.charged > 0 ? t("tv.charged") : t("tv.zero");
  const tiers = taxTiers(rules.taxSchedule, tax.ci);
  return (
    <>
      <div className="eyebrow">{t("tv.eyebrow")}</div>
      <div className="tv-label">{label}</div>
      <div className={"tv-amt" + (tax.charged > 0 ? "" : " zero")}>{rm(tax.charged)}</div>
      {tiers.length > 0 && (
        <div className="tv-sec">
          <div className="tv-h"><span>{t("tv.calc")}</span><b>{t("rl.ci")} {rm(tax.ci)}</b></div>
          <div className="tier-bar" aria-hidden="true">
            {tiers.map((x) => <i key={x.i} style={{ width: (x.portion / tax.ci) * 100 + "%", background: tierColor(x.i) }}></i>)}
          </div>
          <ul className="tier-list">
            {tiers.map((x, k) => (
              <li key={x.i}>
                <span className="sw" style={{ background: tierColor(x.i) }}></span>
                <span>{t(k ? "tv.next" : "tv.first", { v: fmt(x.portion) })}</span>
                <span className="rt">{pct(x.rate)}</span>
                <span className="tx">{rm2(x.tax)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="tv-sec lines">
        {tax.rebate ? (
          <>
            <div className="line strong"><span>{t("tv.incomeTax")}</span><b>{rm2(tax.incomeTax)}</b></div>
            <div className="line"><span>{t("tv.rebate")}</span><b>− {rm2(tax.rebate)}</b></div>
            <div className="line total"><span>{label}</span><b>{rm2(tax.charged)}</b></div>
          </>
        ) : (
          <div className="line total solo"><span>{label}</span><b>{rm2(tax.charged)}</b></div>
        )}
      </div>
      <p className="tv-foot">{t("tv.foot")}</p>
    </>
  );
}

/** "My tax" tab. */
export function TaxView({ result, hidden, onEnableReliefs }) {
  return (
    <div id={domId("viewTax")} role="tabpanel" aria-labelledby={domId("tabTax")} aria-live="polite" hidden={hidden}>
      {result.relief ? <Breakdown tax={result.withPrs} /> : <Teaser onEnableReliefs={onEnableReliefs} />}
    </div>
  );
}
