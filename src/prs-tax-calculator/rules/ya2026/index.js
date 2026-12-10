/**
 * LHDN ruleset — Year of Assessment 2026.
 * Everything the calculator needs to know about LHDN for this year lives in this folder.
 * To support a new year, copy this folder (e.g. ya2026/), update the data, and point
 * rules/index.js at it. The engine and UI do not change.
 */
import taxSchedule from "./taxSchedule.js";
import { PRS_RELIEF, pools, children, housingBands, groups } from "./reliefs.js";
import en from "./text.en.js";
import bm from "./text.bm.js";

export default Object.freeze({
  id: "ya2026",
  yearOfAssessment: 2026,
  sources: {
    reliefs: {
      en: "https://www.hasil.gov.my/en/individu/pelepasan-cukai/?isStampsSite=false&lang=en&refererUrl=https%3A%2F%2Fwww.hasil.gov.my%2Fen%2Findividu%2Fpelepasan-cukai%2F",
      bm: "https://www.hasil.gov.my/individu/pelepasan-cukai/?isStampsSite=false&lang=ms&refererUrl=https%3A%2F%2Fwww.hasil.gov.my%2Findividu%2Fpelepasan-cukai%2F",
    },
    taxSchedule: "LHDN Kalkulator Cukai Tahun Taksiran 2025 (rates unchanged for YA 2026)",
  },
  taxSchedule,
  prsRelief: PRS_RELIEF,
  reliefs: { groups, pools, children, housingBands },
  text: { en, bm },
});
