import { createContext, useContext } from "react";

/**
 * Shared by every calculator component:
 * { t, rules, state, update, clearReliefs, links, track }
 */
export const CalculatorContext = createContext(null);

export function useCalculator() {
  const ctx = useContext(CalculatorContext);
  if (!ctx) throw new Error("Calculator components must be rendered inside <PrsTaxCalculator />");
  return ctx;
}
