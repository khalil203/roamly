import type { Currency, Lang } from "../types";
import { en, type Dict } from "../locales/en";
import { ar } from "../locales/ar";
import { fr } from "../locales/fr";

export type { Dict };

export const DICTS: Record<Lang, Dict> = { ar, fr, en };

export const LANG_META: { code: Lang; label: string; native: string; dir: "rtl" | "ltr" }[] = [
  { code: "ar", label: "Arabic", native: "العربية", dir: "rtl" },
  { code: "fr", label: "French", native: "Français", dir: "ltr" },
  { code: "en", label: "English", native: "English", dir: "ltr" }
];

export const CURRENCY_CODES: Currency[] = ["USD", "AED", "SAR", "EUR", "THB"];

export function fill(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] !== undefined ? String(vars[k]) : m));
}

export const dirFor = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
export const localeFor = (lang: Lang) => (lang === "ar" ? "ar-AE-u-nu-latn" : lang === "fr" ? "fr-FR" : "en-US");
