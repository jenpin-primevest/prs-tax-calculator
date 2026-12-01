/**
 * Translator: interface text (this folder) + LHDN wording (the ruleset), per language.
 * t(key, vars) replaces {name} placeholders; {prs} and {ya} come from the ruleset.
 */
import en from "./en.js";
import bm from "./bm.js";
import { fmt } from "../utils/format.js";

export const UI_TEXT = { en, bm };
export const LANGUAGES = ["en", "bm"];

export function createTranslator(lang, rules) {
  const code = LANGUAGES.includes(lang) ? lang : "en";
  const sources = [UI_TEXT[code], rules.text[code], UI_TEXT.en, rules.text.en];
  const defaults = { prs: fmt(rules.prsRelief), ya: rules.yearOfAssessment };
  const lookup = (key) => { for (const src of sources) if (src[key] != null) return src[key]; return undefined; };

  const t = (key, vars = {}) => {
    let s = lookup(key) ?? key;
    for (const [k, v] of Object.entries({ ...defaults, ...vars })) s = s.replaceAll(`{${k}}`, v);
    return s;
  };
  t.has = (key) => lookup(key) != null;
  t.lang = code;
  return t;
}
