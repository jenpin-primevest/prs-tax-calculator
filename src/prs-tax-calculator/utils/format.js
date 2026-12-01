/** Number formatting and parsing (Malaysian Ringgit, en-MY grouping). */
export const fmt = (n) => Math.round(n).toLocaleString("en-MY");
export const fmt2 = (n) => n.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const rm = (n) => "RM " + fmt(n);
export const rm2 = (n) => "RM " + fmt2(n);
export const pct = (r) => Math.round(r * 100) + "%";
export const blankIfZero = (v) => (v ? fmt(v) : "");

/** Reads a number out of whatever was typed ("RM 1,234.50" -> 1234.5). */
export const parseNum = (v) => {
  const n = parseFloat(String(v).replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

/** Shade for tax band i in the "My tax" breakdown. */
export const tierColor = (i) => (i === 0 ? "#dbe2ee" : `rgba(36,50,112,${(0.2 + i * 0.09).toFixed(2)})`);

/** "0 – 5,000", "5,001 – 20,000", … "Above 2,000,000" */
export function bandLabel(t, schedule, i) {
  const { from, to } = schedule.bands[i];
  return to === Infinity ? t("tb.above", { v: fmt(from) }) : `${i ? fmt(from + 1) : 0} – ${fmt(to)}`;
}
