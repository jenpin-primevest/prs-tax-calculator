import { useCalculator } from "../../context.js";

/** "New 2026" / "Updated 2026" pill for a relief whose ruleset entry has a `badge`. Renders nothing otherwise. */
export function Badge({ kind }) {
  const { t } = useCalculator();
  if (kind !== "new" && kind !== "updated") return null;
  return <span className={"ya-pill ya-pill--" + kind}>{t("rl.badge." + kind)}</span>;
}
