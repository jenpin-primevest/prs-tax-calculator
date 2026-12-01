import { useCalculator } from "../context.js";
import { INCOME } from "../config.js";
import { fmt, parseNum } from "../utils/format.js";
import { domId } from "../utils/ids.js";
import { Icon } from "./ui/Icon.jsx";
import { MoneyInput } from "./ui/MoneyInput.jsx";

/** Annual income: typed amount, slider and quick picks. `children` = the relief section. */
export function IncomeCard({ children }) {
  const { t, state, update } = useCalculator();
  const setIncome = (v) => update((s) => { s.income = v; });
  const slider = Math.min(INCOME.max, Math.max(INCOME.min, state.income));
  return (
    <section className="card" aria-labelledby={domId("inputsTitle")}>
      <h2 className="card-title" id={domId("inputsTitle")}><span className="icon-tile"><Icon name="banknote" size={20} /></span><span>{t("in.title")}</span></h2>
      <label className="label" htmlFor={domId("incomeInput")}>{t("in.income")}</label>
      <MoneyInput
        id={domId("incomeInput")} value={state.income} format={fmt} selectOnFocus
        onValue={(raw) => setIncome(Math.min(INCOME.maxTyped, parseNum(raw)))}
      />
      <input
        type="range" id={domId("incomeRange")} min={INCOME.min} max={INCOME.max} step={INCOME.step} aria-label={t("in.income")}
        value={slider} style={{ "--pct": ((slider - INCOME.min) / (INCOME.max - INCOME.min)) * 100 + "%" }}
        onChange={(e) => setIncome(+e.target.value)}
      />
      <div className="range-scale"><span>RM0</span><span>RM{INCOME.max / 1000}k+</span></div>
      <p className="hint">{t("in.incomeHint")}</p>
      <div className="chips">
        {INCOME.presets.map((v) => (
          <button key={v} type="button" className={"chip" + (state.income === v ? " is-active" : "")} onClick={() => setIncome(v)}>RM{v / 1000}k</button>
        ))}
      </div>
      {children}
    </section>
  );
}
