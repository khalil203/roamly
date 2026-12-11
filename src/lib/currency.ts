import type { Currency, Lang } from "../types";

export const CURRENCIES: { code: Currency; rate: number; label: string }[] = [
  { code: "USD", rate: 1, label: "US Dollar" },
  { code: "AED", rate: 3.6725, label: "UAE Dirham" },
  { code: "SAR", rate: 3.75, label: "Saudi Riyal" },
  { code: "EUR", rate: 0.92, label: "Euro" },
  { code: "THB", rate: 35.8, label: "Thai Baht" }
];

export const convert = (usd: number, currency: Currency) => {
  const c = CURRENCIES.find((x) => x.code === currency) || CURRENCIES[0];
  return usd * c.rate;
};

export function formatMoney(usd: number, currency: Currency, lang: Lang, opts: { cents?: boolean } = {}) {
  const locale = lang === "ar" ? "ar-AE-u-nu-latn" : lang === "fr" ? "fr-FR" : "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: opts.cents ? 2 : 0,
    minimumFractionDigits: 0
  }).format(convert(usd, currency));
}

export const currencyLabel = (c: Currency) => c;
