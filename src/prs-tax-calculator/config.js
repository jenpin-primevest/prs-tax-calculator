/**
 * Defaults the host app can override through <PrsTaxCalculator /> props.
 */
export const DEFAULT_LINKS = Object.freeze({
  /** "Start contributing" buttons */
  enrol: "https://prsenrolment.ppa.my",
  /** "Find a PRS Fund" — PRS Member Portal login */
  memberPortal: "https://www.prsmember.my",
});

/** Browser storage key for the user's inputs. Pass `storageKey={null}` to turn saving off. */
export const DEFAULT_STORAGE_KEY = "ppa-prs-tax-calculator-v2";

/** Income input: slider range and quick-pick amounts. */
export const INCOME = Object.freeze({
  min: 0,
  max: 300000,
  step: 1000,
  maxTyped: 1e9,
  initial: 75000,
  presets: [30000, 50000, 75000, 120000, 250000],
});

/** Max count per child row. */
export const MAX_CHILDREN_PER_ROW = 20;

/** Relief group open when the panel first shows. */
export const INITIAL_OPEN_GROUP = "epf";
