/**
 * Relief amounts from user inputs, using a ruleset's relief definitions.
 * Pure functions. `inputs` = { income, ded, kids, house } (see state/defaults.js).
 */

const lookups = new WeakMap();
/** Flat lookups of a ruleset's relief items and sub-items (built once per ruleset). */
export function reliefIndex(rules) {
  let idx = lookups.get(rules);
  if (!idx) {
    const items = rules.reliefs.groups.flatMap((g) => g.items);
    idx = {
      items: Object.fromEntries(items.map((it) => [it.id, it])),
      subs: Object.fromEntries(items.flatMap((it) => it.subs ?? []).map((sb) => [sb.id, sb])),
      housingCap: Object.fromEntries(rules.reliefs.housingBands.map((b) => [b.id, b.cap])),
    };
    lookups.set(rules, idx);
  }
  return idx;
}

/** Amount claimed for one sub-item (capped at its own limit). */
export const subValue = (sub, inputs) => Math.min(sub.cap, inputs.ded[sub.id] ?? 0);

/** Amount claimed for one relief item, before any shared (pool) limit. */
export function itemValue(item, inputs, rules) {
  switch (item.type) {
    case "fixed":    return item.amount;
    case "check":    return inputs.ded[item.id] ? item.amount : 0;
    case "multi":    return Math.min(item.cap, item.subs.reduce((sum, sb) => sum + subValue(sb, inputs), 0));
    case "children": return rules.reliefs.children.reduce((sum, c) => sum + c.amount * (inputs.kids[c.id] ?? 0), 0);
    case "housing":  return Math.min(reliefIndex(rules).housingCap[inputs.house.band], inputs.house.amt);
    default:         return Math.min(item.cap, inputs.ded[item.id] ?? item.preset ?? 0);   // "amount"
  }
}

/**
 * Total reliefs and chargeable income, with and without PRS.
 * Pools (rows that share one limit) are applied after summing their items.
 */
export function reliefTotals(inputs, rules) {
  let reliefs = 0, prs = 0;
  const groupTotals = {}, pooled = {};
  for (const g of rules.reliefs.groups) {
    groupTotals[g.id] = 0;
    for (const it of g.items) {
      const v = itemValue(it, inputs, rules);
      groupTotals[g.id] += v;
      if (it.isPrs) prs += v; else reliefs += v;
      if (it.pool) pooled[it.pool] = { group: g.id, sum: (pooled[it.pool]?.sum ?? 0) + v };
    }
  }
  for (const [pool, { group, sum }] of Object.entries(pooled)) {
    const excess = Math.max(0, sum - rules.reliefs.pools[pool]);
    reliefs -= excess;
    groupTotals[group] -= excess;
  }
  const beforePrs = inputs.income - reliefs;
  return {
    reliefs: reliefs + prs, prs, groupTotals,
    ci: Math.max(0, beforePrs - prs), ciWithoutPrs: Math.max(0, beforePrs),
  };
}

/** Number of items in a group with something claimed (fixed reliefs don't count). */
export const claimedCount = (group, inputs, rules) =>
  group.items.filter((it) => it.type !== "fixed" && itemValue(it, inputs, rules) > 0).length;
