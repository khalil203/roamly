import type { ItemType } from "../types";

export const TAX_RATE = 0.05;
export const SERVICE_RATE = 0.025;

export const EXTRAS: { key: string; price: number; per: "person" | "booking" }[] = [
  { key: "privateGuide", price: 60, per: "person" },
  { key: "airportTransfer", price: 35, per: "booking" },
  { key: "photoPackage", price: 45, per: "booking" },
  { key: "travelInsurance", price: 25, per: "person" },
  { key: "cookingClass", price: 40, per: "person" }
];

export interface PriceInput {
  itemType: ItemType;
  unitPrice: number;
  adults: number;
  children: number;
  nights?: number;
  extras: string[];
  promoPercent?: number;
}

export interface PriceResult {
  base: number;
  extrasTotal: number;
  subtotal: number;
  discount: number;
  taxes: number;
  service: number;
  total: number;
}

export function calcPrice(input: PriceInput): PriceResult {
  const { itemType, unitPrice, adults, children, nights = 1, extras, promoPercent = 0 } = input;
  let base = 0;
  if (itemType === "hotel") base = unitPrice * Math.max(1, nights);
  else base = unitPrice * (adults + children * 0.7);
  const travellers = Math.max(1, adults + children);
  let extrasTotal = 0;
  for (const key of extras) {
    const ex = EXTRAS.find((e) => e.key === key);
    if (!ex) continue;
    extrasTotal += ex.per === "person" ? ex.price * travellers : ex.price;
  }
  const subtotal = base + extrasTotal;
  const discount = base * (Math.min(100, Math.max(0, promoPercent)) / 100);
  const taxable = Math.max(0, base - discount);
  const taxes = taxable * TAX_RATE;
  const service = taxable * SERVICE_RATE;
  const total = Math.round((taxable + extrasTotal + taxes + service) * 100) / 100;
  return {
    base: Math.round(base * 100) / 100,
    extrasTotal,
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(discount * 100) / 100,
    taxes: Math.round(taxes * 100) / 100,
    service: Math.round(service * 100) / 100,
    total
  };
}
