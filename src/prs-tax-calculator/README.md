# PRS Tax Savings Calculator (module)

A self-contained React module for the PRS tax savings calculator. It renders the **page body only**.
The header, footer and page background come from the app it is placed in.

## Add it to the main app

1. Copy this whole folder (`prs-tax-calculator/`) into the main app, e.g. `src/features/prs-tax-calculator/`.
2. Render it inside the main app's normal page layout (the one that already has the header and footer):

```jsx
import PrsTaxCalculator from "@/features/prs-tax-calculator";

export default function TaxSavingsPage() {
  const { lang } = useLanguage();            // the main app's own language state ("en" | "bm")
  return <PrsTaxCalculator lang={lang} />;
}
```

That's all. The styles are imported by `index.js` and are scoped under `.prs-calc`, so they don't affect the rest of the app.

**Requirements:** React 18 or 19, and a bundler that imports `.css` and `.jsx` (Vite, Next.js, CRA, webpack). No other dependencies.

## Props

| Prop | Default | Purpose |
|---|---|---|
| `lang` | `"en"` | `"en"` or `"bm"`. The host app owns the language (e.g. its header toggle). |
| `rules` | current year | LHDN ruleset to use (see below). |
| `links` | PPA URLs | Override `{ enrol, memberPortal }` for the buttons. |
| `onEvent` | `window.gtag` | Analytics: called as `onEvent("tax_calc_start", { saving, reliefs })`. Pass your own tracker, or `null` to turn off. |
| `storageKey` | `"ppa-prs-tax-calculator-v2"` | Browser storage key for the user's inputs. `null` = don't save. |
| `className` | — | Extra class on the root element. |

## Fitting it to the host layout

Set these CSS variables on `.prs-calc` or any parent:

| Variable | Default | Use |
|---|---|---|
| `--prs-sticky-top` | `5.5rem` | Desktop: how far below the top the result card sticks. Set to the host header's height plus a gap. |
| `--prs-sticky-z` | `40` | Phone: z-index of the bottom savings bar. Keep it below the host header/menus if they overlap. |

Fonts: the calculator uses **Inter** and **Sora** if the page loads them (as prscalculator.ppa.my does), otherwise system fonts.

## Folder guide

```
prs-tax-calculator/
├── index.js                  public entry (component + styles)
├── PrsTaxCalculator.jsx      root component: composes the sections, provides shared context
├── config.js                 defaults: links, storage key, income slider and presets
├── rules/                    ★ LHDN rules — data only, one folder per year of assessment
│   ├── index.js              which year is current
│   └── ya2025/
│       ├── taxSchedule.js    tax bands and rebates
│       ├── reliefs.js        reliefs: limits, sub-limits, claim types, grouping
│       ├── text.en.js        LHDN relief wording (English), word for word
│       ├── text.bm.js        LHDN relief wording (BM), word for word
│       └── source/           LHDN page snapshot (CSV/MD) the tests check against
├── engine/                   pure calculation (no React): tax, reliefs, calculate, estimates
├── i18n/                     interface text (not LHDN wording) + translator
├── state/                    input model, safe load/save, useCalculatorState hook
├── hooks/                    useCountUp, useOnScreen
├── components/               UI, one file per section
│   ├── reliefs/              relief section, groups, one field component per claim type
│   ├── result/               result card, "Tax savings" and "My tax" tabs
│   └── ui/                   MoneyInput, Icon, Disclosure
├── utils/                    formatting, element ids
├── styles/                   prs-tax-calculator.css (scoped under .prs-calc)
└── __tests__/                rules vs LHDN, engine, text coverage
```

## Updating for a new year of assessment

1. Copy `rules/ya2025/` to `rules/ya2026/`.
2. Replace `source/` with a fresh extract of the LHDN Tax Relief table for that year.
3. Update `reliefs.js`, `taxSchedule.js` and `text.*.js` to match.
4. Mark reliefs (or sub-items) that changed from the previous year with `badge: "updated"`, and new ones with `badge: "new"`. They show a "Updated {year}" / "New {year}" pill on that relief only. Remove the previous year's badges.
5. Point `rules/index.js` at the new folder.
6. Run `npm test`. The rules tests fail on any limit, claim type or wording that doesn't match the LHDN snapshot.

The engine and the UI don't need changes, unless LHDN adds a new *kind* of claim. In that case, add a field component in `components/reliefs/fields.jsx` and register it in `FIELD_BY_TYPE`.

## Design notes

- **Rules are data, not code.** All LHDN figures and wording live in `rules/<year>/`; nothing else hard-codes a rate, limit or LHDN sentence. Interface text uses `{prs}` and `{ya}` placeholders filled from the ruleset.
- **Pure engine.** `engine/` has no React or DOM, so it's unit-tested directly and can be reused (e.g. server-side).
- **One component per claim type.** `FIELD_BY_TYPE` maps a relief's `type` to its field component.
- **No global side effects.** CSS is scoped, element ids are prefixed `prs-`, icons are inline (no shared SVG ids), and the module doesn't touch `<html>`, `<body>` or the host footer.
