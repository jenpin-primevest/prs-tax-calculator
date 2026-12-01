import { useCalculator } from "../../context.js";
import { claimedCount } from "../../engine/index.js";
import { rm } from "../../utils/format.js";
import { Icon } from "../ui/Icon.jsx";
import { FIELD_BY_TYPE, layoutOf } from "./fields.jsx";

/** Renders a group's items in ruleset order; consecutive simple fields / tick boxes share a grid. */
function GroupItems({ group }) {
  const blocks = [];
  for (const item of group.items) {
    const Field = FIELD_BY_TYPE[item.type];
    const el = <Field key={item.id} item={item} />;
    const layout = layoutOf(item.type);
    const last = blocks[blocks.length - 1];
    if (!layout) blocks.push(el);
    else if (last?.layout === layout) last.items.push(el);
    else blocks.push({ layout, items: [el] });
  }
  return blocks.map((b, i) => (b.layout ? <div key={i} className={b.layout}>{b.items}</div> : b));
}

/** One collapsible relief group (Individual, Medical, …). */
export function ReliefGroup({ group, total, open, onToggle }) {
  const { t, rules, state } = useCalculator();
  const n = claimedCount(group, state, rules);
  return (
    <details className="cat" open={open} onToggle={(e) => onToggle(group.id, e.currentTarget.open)}>
      <summary>
        <span className="cat-text">
          <span className="cat-title">{t("g." + group.id)}</span>
          <span className="cat-meta">{n ? t("g.meta", { n }) : t(group.id === "auto" ? "g.metaAuto" : "g.metaNone")}</span>
        </span>
        <span className={"cat-total" + (total <= 0 ? " is-zero" : "")}>{rm(total)}</span>
        <span className="cat-chev"><Icon name="chevron" /></span>
      </summary>
      <div className="cat-body">
        {group.intro && <p className="f-label cat-intro">{t(group.intro)}</p>}
        <GroupItems group={group} />
      </div>
    </details>
  );
}
