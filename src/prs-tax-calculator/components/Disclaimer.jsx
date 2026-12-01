import { useCalculator } from "../context.js";

/** Calculator-specific disclaimer. The host app's footer carries PPA's general disclaimer. */
export function Disclaimer() {
  const { t } = useCalculator();
  return <p className="calc-disclaimer">{t("disc.calc")}</p>;
}
