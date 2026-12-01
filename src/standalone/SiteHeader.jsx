import { useEffect, useState } from "react";

/** Stand-in for the main app's header (logo, nav, language toggle). */
const NAV_PATHS = { en: { home: "/", savings: "/savings", drawdown: "/drawdown" }, bm: { home: "/", savings: "/simpanan", drawdown: "/pengeluaran" } };
const MenuIcon = ({ open }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {open ? <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></> : <><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></>}
  </svg>
);

function NavLinks({ t, lang }) {
  return (
    <>
      {["home", "savings", "drawdown"].map((k) => (
        <a key={k} className="nav-pill" href={"https://prscalculator.ppa.my" + NAV_PATHS[lang][k]}>{t("nav." + k)}</a>
      ))}
      <a className="nav-pill is-active" href="#top" aria-current="page">{t("nav.tax")}</a>
    </>
  );
}

function Actions({ t, lang, setLang }) {
  return (
    <>
      <div className="lang-toggle" role="group" aria-label={t("lang.label")}>
        <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
        <button type="button" aria-pressed={lang === "bm"} onClick={() => setLang("bm")}>BM</button>
      </div>
      <a className="btn-primary btn-sm" href="https://www.prsmember.my" target="_blank" rel="noopener noreferrer">{t("nav.login")}</a>
      <a className="btn-secondary btn-sm" href="https://prsenrolment.ppa.my" target="_blank" rel="noopener noreferrer">{t("nav.enrol")}</a>
    </>
  );
}

export default function SiteHeader({ t, lang, setLang }) {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={"prs-header" + (compact ? " is-compact" : "") + (open ? " menu-open" : "")}>
      <div className="app-container">
        <div className="header-row">
          <a className="logo" href="https://www.ppa.my" target="_blank" rel="noopener noreferrer" aria-label="Open PPA website">
            <img src="https://prscalculator.ppa.my/picture2.png" alt="PPA Logo" width="450" height="148" />
          </a>
          <nav className="nav" aria-label="Primary"><NavLinks t={t} lang={lang} /></nav>
          <div className="header-actions"><Actions t={t} lang={lang} setLang={setLang} /></div>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobileMenu" aria-label="Menu" onClick={() => setOpen(!open)}>
            <MenuIcon open={open} />
          </button>
        </div>
        <div className={"mobile-menu" + (open ? " is-open" : "")} id="mobileMenu">
          <NavLinks t={t} lang={lang} />
          <div className="row"><Actions t={t} lang={lang} setLang={setLang} /></div>
        </div>
      </div>
    </header>
  );
}
