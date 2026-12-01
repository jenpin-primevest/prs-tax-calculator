import { useCalculator } from "../context.js";

export function Hero() {
  const { t } = useCalculator();
  return (
    <section className="hero">
      <h1 className="fade-up">{t("hero.title")}</h1>
      <p className="fade-up d1">{t("hero.sub")}</p>
    </section>
  );
}
