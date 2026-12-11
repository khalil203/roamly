import type { Loc } from "../types";

export const L = (en: string, ar: string, fr: string): Loc => ({ en, ar, fr });
export const img = (path: string) => `${import.meta.env.BASE_URL}images/${path}`;
export const money = (n: number) => Math.round(n * 100) / 100;
export const iso = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (base: Date | string, days: number) => {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
};
