# PRS Tax Calculator

| Path | What it is |
|---|---|
| `src/prs-tax-calculator/` | **The calculator module.** Copy this folder into the main app. See its [README](src/prs-tax-calculator/README.md). |
| `src/standalone/` | Preview only: a stand-in for the main app (header, footer, background, language switch) so the module can be run and deployed on its own. Not needed in the main app. |
| `dev/` | Original reference files (old HTML calculator, LHDN Excel calculator, relief mapping notes). |

```bash
npm install
npm run dev      # run the standalone preview
npm test         # rules vs LHDN, engine, text coverage
npm run build    # build the standalone preview (deployed on Vercel)
```
