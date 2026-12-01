/**
 * One component per claim type in the ruleset (see rules/<year>/reliefs.js).
 * FIELD_BY_TYPE maps a relief's `type` to the component that renders it.
 */
import { useCalculator } from "../../context.js";
import { estimates, itemValue, reliefIndex, subValue } from "../../engine/index.js";
import { blankIfZero, fmt, parseNum, rm } from "../../utils/format.js";
import { domId } from "../../utils/ids.js";
import { MAX_CHILDREN_PER_ROW } from "../../config.js";
import { Icon } from "../ui/Icon.jsx";
import { MoneyInput } from "../ui/MoneyInput.jsx";
import { Disclosure } from "../ui/Disclosure.jsx";
import { Badge } from "../ui/Badge.jsx";

/** LHDN notes: single lines show as-is; multi-line lists go behind "See details". */
function LhdnNote({ text }) {
  const { t } = useCalculator();
  return text.includes("\n") ? <Disclosure label={t("rl.details")}>{text}</Disclosure> : <span>{text}</span>;
}

/** Given to everyone — shown locked. */
function FixedField({ item }) {
  const { t } = useCalculator();
  return (
    <div className="field">
      <div className="f-head"><span className="f-label">{t("d." + item.id)}</span><span className="f-cap">{t("rl.automatic")}</span></div>
      <div className="input-locked"><span>{rm(item.amount)}</span><Icon name="lock" size={15} /></div>
      <p className="f-foot"></p>
    </div>
  );
}

/** Entered amount, capped at the LHDN limit. Optional auto-fill estimate. */
function AmountField({ item }) {
  const { t, rules, state, update } = useCalculator();
  const noteKey = "h." + item.id;
  return (
    <div className="field">
      <div className="f-head">
        <label className="f-label" htmlFor={domId("d-" + item.id)}><Badge kind={item.badge} />{t("d." + item.id)}</label>
        <span className="f-cap">{t("rl.max", { v: fmt(item.cap) })}</span>
      </div>
      <MoneyInput
        small id={domId("d-" + item.id)} placeholder="0" value={itemValue(item, state, rules)} format={blankIfZero}
        onValue={(raw) => update((s) => { s.ded[item.id] = Math.min(item.cap, parseNum(raw)); })}
      />
      <p className="f-foot">
        {item.estimate && (
          <button type="button" className="f-auto" onClick={() => update((s) => { s.ded[item.id] = estimates[item.estimate](s.income, item.cap); })}>
            <Icon name="wand" size={12} />{t("rl.auto." + item.estimate)}
          </button>
        )}
        {t.has(noteKey) && <LhdnNote text={t(noteKey)} />}
      </p>
    </div>
  );
}

/** Tick box worth a fixed amount. */
function CheckField({ item }) {
  const { t, state, update } = useCalculator();
  return (
    <label className="toggle-tile">
      <input type="checkbox" checked={!!state.ded[item.id]} onChange={(e) => update((s) => { s.ded[item.id] = e.target.checked; })} />
      <span className="tt-check"><Icon name="check" size={12} /></span>
      <span className="tt-text"><Badge kind={item.badge} />{t("d." + item.id)}</span>
      <span className="tt-amt">{rm(item.amount)}</span>
    </label>
  );
}

/** Row with sub-limits: one capped input per numbered sub-item, plus the row limit. */
function MultiField({ item }) {
  const { t, state, update } = useCalculator();
  return (
    <div className="wide multi">
      <div className="f-head">
        <span className="f-label"><Badge kind={item.badge} />{t("d." + item.id)}</span>
        <span className="f-cap">{t("rl.max", { v: fmt(item.cap) })}</span>
      </div>
      {item.subs.map((sb) => (
        <div className="sub-field" key={sb.id}>
          <div className="f-head">
            <label className="sub-text" htmlFor={domId("d-" + sb.id)}><Badge kind={sb.badge} />{t("d." + sb.id)}</label>
            <span className="f-cap">{t("rl.max", { v: fmt(sb.cap) })}</span>
          </div>
          <MoneyInput
            small id={domId("d-" + sb.id)} placeholder="0" value={subValue(sb, state)} format={blankIfZero}
            onValue={(raw) => update((s) => { s.ded[sb.id] = Math.min(sb.cap, parseNum(raw)); })}
          />
        </div>
      ))}
    </div>
  );
}

/** Child rows: a count per row × the row's amount. */
function ChildrenField({ item }) {
  const { t, rules, state, update } = useCalculator();
  const step = (id, d) => update((s) => { s.kids[id] = Math.max(0, Math.min(MAX_CHILDREN_PER_ROW, s.kids[id] + d)); });
  return (
    <div className="wide">
      <div className="f-head"><span className="f-label"><Badge kind={item.badge} />{t("d.kids")}</span></div>
      <div className="kids-list">
        {rules.reliefs.children.map(({ id, amount }) => {
          const [first, ...rest] = t("k." + id).split("\n");
          const n = state.kids[id];
          return (
            <div className="kid-row" key={id}>
              <div className="kid-label">
                {first}{rest.length > 0 && <Disclosure label={t("rl.details")}>{rest.join("\n")}</Disclosure>}
                <small>{t("k.each", { v: fmt(amount) })}</small>
              </div>
              <div>
                <div className={"stepper" + (n ? " has-val" : "")} role="group" aria-label={t("k." + id)}>
                  <button type="button" aria-label="−" disabled={!n} onClick={() => step(id, -1)}>−</button>
                  <output>{n}</output>
                  <button type="button" aria-label="+" onClick={() => step(id, 1)}>+</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Housing loan interest: choose a price band, enter interest up to its limit. */
function HousingField({ item }) {
  const { t, rules, state, update } = useCalculator();
  const { housingCap } = reliefIndex(rules);
  const cap = housingCap[state.house.band];
  return (
    <div className="wide">
      <div className="f-head"><label className="f-label" htmlFor={domId("houseAmt")}><Badge kind={item.badge} />{t("d.house")}</label></div>
      <p className="f-foot">{t("h.house")}</p>
      <span className="sub-label">{t("hs.limit")}</span>
      <div className="seg2">
        {rules.reliefs.housingBands.map((b, i) => [
          i > 0 && <span key={b.id + "-or"} className="seg-or">{t("hs.or")}</span>,
          <label key={b.id}>
            <input type="radio" name={domId("houseBand")} checked={state.house.band === b.id}
              onChange={() => update((s) => { s.house.band = b.id; s.house.amt = Math.min(b.cap, s.house.amt); })} />
            <b>{t("hs." + b.id)}</b><small>{t("rl.max", { v: fmt(b.cap) })}</small>
          </label>,
        ])}
      </div>
      <MoneyInput
        small id={domId("houseAmt")} placeholder="0" value={Math.min(cap, state.house.amt)} format={blankIfZero}
        onValue={(raw) => update((s) => { s.house.amt = Math.min(housingCap[s.house.band], parseNum(raw)); })}
      />
    </div>
  );
}

export const FIELD_BY_TYPE = {
  fixed: FixedField,
  amount: AmountField,
  check: CheckField,
  multi: MultiField,
  children: ChildrenField,
  housing: HousingField,
};

/** Simple fields share a layout grid; tick boxes share another; the rest stand alone. */
export const layoutOf = (type) => (type === "check" ? "toggles" : type === "fixed" || type === "amount" ? "fields" : null);
