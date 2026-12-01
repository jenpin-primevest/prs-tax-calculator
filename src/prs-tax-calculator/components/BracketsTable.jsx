import { useCalculator } from "../context.js";
import { bandLabel, pct, rm } from "../utils/format.js";
import { domId } from "../utils/ids.js";
import { Icon } from "./ui/Icon.jsx";

/** Tax saved by income bracket for the full PRS relief. Rows are clickable when reliefs are off. */
export function BracketsTable({ result, onPickBand }) {
  const { t, rules } = useCalculator();
  const { taxSchedule, prsRelief } = rules;
  return (
    <section className="block" aria-labelledby={domId("bracketsTitle")}>
      <div className="card">
        <h2 className="card-title" id={domId("bracketsTitle")}><span className="icon-tile"><Icon name="table" size={20} /></span><span>{t("tb.title")}</span></h2>
        <p className="table-sub">{t("tb.sub")}</p>
        <table className="brackets">
          <thead><tr>
            <th>{`${t(result.relief ? "rl.ci" : "in.income")} (RM)`}</th>
            <th className="num">{t("tb.rate")}</th>
            <th className="num">{t("tb.saving")}</th>
            <th className="num cost-col">{t("r.cost")}</th>
          </tr></thead>
          <tbody>
            {taxSchedule.bands.map(({ rate }, i) => {
              const saved = prsRelief * rate, current = i === result.idx;
              return (
                <tr key={i} className={current ? "is-current" : ""} onClick={() => onPickBand(i)}>
                  <td>{bandLabel(t, taxSchedule, i)}{current && <span className="you">{t("tb.you")}</span>}</td>
                  <td className="num">{pct(rate)}</td>
                  <td className="num save">{rm(saved)}</td>
                  <td className="num cost-col">{rm(prsRelief - saved)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
