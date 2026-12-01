import { useCalculator } from "../context.js";
import { useOnScreen } from "../hooks/useOnScreen.js";
import { rm } from "../utils/format.js";

/**
 * Phone-only bar ("PRS saves you RMxxx. Start contributing.").
 * Shows while the user is working in the relief section and the result card is off screen.
 * Hidden on wider screens by CSS (the result card stays in view there).
 * Watching the relief section (not the page) keeps it from covering the host app's footer.
 */
export function StickyBar({ saving, resultRef, reliefsRef }) {
  const { t, state, links, track } = useCalculator();
  const resultOnScreen = useOnScreen(resultRef, true);
  const reliefsOnScreen = useOnScreen(reliefsRef, false);
  const show = state.reliefsOn && reliefsOnScreen && !resultOnScreen && saving > 0;
  return (
    <div className={"sticky-bar" + (show ? " is-visible" : "")} role="region" aria-label={t("sb.cta")} aria-hidden={!show}>
      <p>{t("sb.pre")}<b>{rm(saving)}</b>{t("sb.post")}</p>
      <a className="btn-primary" href={links.enrol} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} onClick={() => track("sticky_start")}>
        {t("sb.cta")}
      </a>
    </div>
  );
}
