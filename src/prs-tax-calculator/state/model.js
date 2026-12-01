/**
 * Shape of the calculator's inputs, and safe loading/saving.
 * Language is NOT stored here — it belongs to the host app (passed in as a prop).
 */
import { INCOME } from "../config.js";

export const emptyChildren = (rules) => Object.fromEntries(rules.reliefs.children.map((c) => [c.id, 0]));
export const emptyHousing = (rules) => ({ band: rules.reliefs.housingBands[0].id, amt: 0 });

export const initialState = (rules) => ({
  income: INCOME.initial,
  reliefsOn: false,
  ded: {},                       // relief amounts / ticks, keyed by relief or sub-item id
  kids: emptyChildren(rules),    // count per child row
  house: emptyHousing(rules),    // chosen price band + interest paid
  tab: "save",                   // result card tab: "save" | "tax"
});

const ALLOWED = { tab: ["save", "tax"] };

/** Reads saved inputs; anything missing, wrongly typed or unreadable falls back to defaults. */
export function loadState(storageKey, rules) {
  const s = initialState(rules);
  if (!storageKey) return s;
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey)) || {};
    for (const k of Object.keys(s)) {
      if (typeof saved[k] !== typeof s[k] || (ALLOWED[k] && !ALLOWED[k].includes(saved[k]))) continue;
      s[k] = saved[k];
    }
    s.kids = { ...emptyChildren(rules), ...s.kids };
    s.house = { ...emptyHousing(rules), ...s.house };
  } catch { /* storage unavailable or corrupt: use defaults */ }
  return s;
}

export function saveState(storageKey, state) {
  if (!storageKey) return;
  try { window.localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* storage full or blocked */ }
}
