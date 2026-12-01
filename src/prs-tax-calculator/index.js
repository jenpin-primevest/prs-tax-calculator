/**
 * PRS Tax Savings Calculator — public entry point.
 *
 *   import PrsTaxCalculator from "./prs-tax-calculator";
 *   <PrsTaxCalculator lang={lang} />
 *
 * Styles are scoped under .prs-calc and imported here, so the host app only imports this file.
 */
import "./styles/prs-tax-calculator.css";

export { default } from "./PrsTaxCalculator.jsx";
export { default as PrsTaxCalculator } from "./PrsTaxCalculator.jsx";
export { CURRENT_RULES, YA2025, YA2026 } from "./rules/index.js";
export { calculate, reliefTotals, taxCharged } from "./engine/index.js";
export { DEFAULT_LINKS, DEFAULT_STORAGE_KEY } from "./config.js";
