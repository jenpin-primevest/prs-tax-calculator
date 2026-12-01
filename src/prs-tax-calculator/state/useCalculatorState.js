import { useCallback, useEffect, useState } from "react";
import { emptyChildren, emptyHousing, loadState, saveState } from "./model.js";

/**
 * Calculator inputs with persistence.
 * `update(draft => { draft.x = … })` edits a copy, so components can write simple mutations.
 */
export function useCalculatorState(rules, storageKey) {
  const [state, setState] = useState(() => loadState(storageKey, rules));

  useEffect(() => { saveState(storageKey, state); }, [storageKey, state]);

  const update = useCallback((recipe) => setState((prev) => {
    const draft = structuredClone(prev);
    recipe(draft);
    return draft;
  }), []);

  const clearReliefs = useCallback(() => update((s) => {
    s.ded = {};
    s.kids = emptyChildren(rules);
    s.house = emptyHousing(rules);
  }), [update, rules]);

  return { state, update, clearReliefs };
}
