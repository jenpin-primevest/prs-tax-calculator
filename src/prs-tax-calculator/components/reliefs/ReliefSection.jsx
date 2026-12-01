import { forwardRef, useState } from "react";
import { useCalculator } from "../../context.js";
import { INITIAL_OPEN_GROUP } from "../../config.js";
import { rm } from "../../utils/format.js";
import { domId } from "../../utils/ids.js";
import { Icon } from "../ui/Icon.jsx";
import { ReliefGroup } from "./ReliefGroup.jsx";

/** "Add my tax reliefs" switch and the relief panel (one group open at a time). */
export const ReliefSection = forwardRef(function ReliefSection({ totals }, ref) {
  const { t, rules, state, update, clearReliefs } = useCalculator();
  const [openGroup, setOpenGroup] = useState(INITIAL_OPEN_GROUP);
  const onToggle = (id, open) => setOpenGroup((cur) => (open ? id : cur === id ? null : cur));

  return (
    <div className="reliefs" ref={ref}>
      <label className="rl-head" htmlFor={domId("reliefToggle")}>
        <span className="icon-tile"><Icon name="receipt" size={20} /></span>
        <span className="rl-text"><span className="rl-title">{t("rl.title")}</span><span className="rl-sub">{t("rl.sub")}</span></span>
        <span className="switch">
          <input type="checkbox" id={domId("reliefToggle")} role="switch" checked={state.reliefsOn}
            onChange={(e) => update((s) => { s.reliefsOn = e.target.checked; })} />
          <span></span>
        </span>
      </label>

      <div className="rl-body" id={domId("reliefPanel")} hidden={!state.reliefsOn}>
        <div className="rl-summary" aria-live="polite">
          <span>{t("rl.total")}</span>
          <b>{rm(totals.reliefs)}</b>
        </div>
        <p className="rl-note">
          <a className="lhdn-link" href={rules.sources.reliefs[t.lang]} target="_blank" rel="noopener noreferrer">
            {t("rl.lhdn")}<Icon name="arrow" size={12} />
          </a>
        </p>

        {rules.reliefs.groups.map((g) => (
          <ReliefGroup key={g.id} group={g} total={totals.groupTotals[g.id]} open={openGroup === g.id} onToggle={onToggle} />
        ))}

        <div className="rl-foot">
          <button type="button" className="rl-reset" onClick={clearReliefs}>
            <Icon name="eraser" size={14} />{t("rl.reset")}
          </button>
        </div>
      </div>
    </div>
  );
});
