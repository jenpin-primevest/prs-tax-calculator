/**
 * Standalone preview — plays the role of the main app.
 * It owns the header, footer, page background and language, and drops the calculator
 * module in as page content. In the real app, only the <PrsTaxCalculator /> line is needed.
 */
import { StrictMode, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import PrsTaxCalculator from "../prs-tax-calculator/index.js";
import SiteHeader from "./SiteHeader.jsx";
import SiteFooter from "./SiteFooter.jsx";
import COPY from "./copy.js";
import "./shell.css";

const LANG_KEY = "ppa-site-lang";
const readLang = () => { try { return localStorage.getItem(LANG_KEY) === "bm" ? "bm" : "en"; } catch { return "en"; } };

function Site() {
  const [lang, setLang] = useState(readLang);
  useEffect(() => {
    document.documentElement.lang = lang === "bm" ? "ms-MY" : "en-MY";
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
  }, [lang]);
  const t = useMemo(() => (key, vars = {}) => Object.entries(vars).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, v), COPY[lang][key] ?? key), [lang]);

  return (
    <>
      <SiteHeader t={t} lang={lang} setLang={setLang} />
      <div className="page-bg" id="top">
        <div className="aurora" aria-hidden="true"></div>
        <div className="grid-pattern" aria-hidden="true"></div>
        <main className="site-main">
          <PrsTaxCalculator lang={lang} />
        </main>
      </div>
      <SiteFooter t={t} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<StrictMode><Site /></StrictMode>);
