import type { Booking, Coupon, Customer, Loc, Review, SiteSettings } from "../types";
import { L, addDays, img, iso } from "./helpers";
import { tours } from "./tours";
import { hotels } from "./hotels";
import { packages } from "./packages";
import { destinations } from "./destinations";
import { calcPrice } from "../lib/pricing";

export const settings: SiteSettings = {
  brandTagline: "Discover Beyond",
  supportEmail: "hello@roamly.travel",
  phone: "+66 2 000 1234",
  address: "Sukhumvit Soi 24, Bangkok, Thailand",
  defaultCurrency: "USD",
  demoMode: true,
  hiddenSections: []
};

export const coupons: Coupon[] = [
  { code: "ROAMLY10", percent: 10, active: true, uses: 41, maxUses: 500, minSpend: 0, expires: "2027-06-30" },
  { code: "GOLD15", percent: 15, active: true, uses: 12, maxUses: 250, minSpend: 1000, expires: "2027-03-31" },
  { code: "WELCOME5", percent: 5, active: true, uses: 208, maxUses: 1000, minSpend: 0, expires: "2027-12-31" },
  { code: "SUMMER20", percent: 20, active: false, uses: 88, maxUses: 100, minSpend: 2000, expires: "2026-09-30" }
];

const names = [
  "Layla Al-Farsi", "Omar Haddad", "Sarah Benali", "Julien Moreau", "Camille Dubois",
  "Emily Carter", "James Wilson", "Noor Al-Saud", "Ahmed Farouk", "Nour Khalil",
  "Yasmine Mansour", "Karim Nasser", "Clara Martin", "Lucas Bernard", "Sophie Laurent",
  "Aisha Rahman", "Fatima Zahra", "Mehdi Alaoui", "Daniel Müller", "Elena Rossi"
];
const countries = ["UAE", "Lebanon", "Morocco", "France", "France", "UK", "UK", "Saudi Arabia", "Egypt", "Egypt", "Jordan", "UAE", "France", "France", "Belgium", "Qatar", "Morocco", "Morocco", "Germany", "Italy"];
const colors = ["#E8AE45", "#2A6F6B", "#C97C5D", "#355C7D", "#8E6C88", "#B08968", "#3D5A80", "#9C6644", "#52796F", "#6D597A"];

const slugify = (n: string) => n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "");

export const customers: Customer[] = names.map((name, i) => ({
  id: `cus-${String(i + 1).padStart(3, "0")}`,
  name,
  email: i === 0 ? "layla.alfarsi@example.com" : `${slugify(name)}@example.com`,
  country: countries[i],
  phone: `+971 5${(i + 10) % 10} ${String(1000000 + i * 13579).slice(0, 7)}`,
  joined: iso(addDays("2026-12-11", -(40 + i * 17))),
  status: i === 13 ? "blocked" : "active",
  bookings: 0,
  spent: 0,
  avatarColor: colors[i % colors.length]
}));

export const DEMO_CUSTOMER = customers[0];
export const DEMO_ADMIN = {
  id: "adm-001", name: "Amira Haddad", email: "admin@roamly.com", role: "admin" as const,
  phone: "+66 80 000 1111", country: "Thailand", avatarColor: "#E8AE45", createdAt: "2025-02-01T09:00:00.000Z",
  travelers: [], prefs: { lang: "ar" as const, currency: "USD" as const, notifications: true, marketing: false }
};

const QUOTES = 8;
export const reviews: Review[] = tours.map((t, i) => {
  const name = names[(i * 3 + 2) % names.length];
  return {
    id: `rev-${String(i + 1).padStart(3, "0")}`,
    tourId: t.id,
    name,
    country: countries[(i * 3 + 2) % countries.length],
    rating: i % 7 === 0 ? 4 : 5,
    date: iso(addDays("2026-12-11", -(12 + i * 9))),
    quoteKey: `q${(i % QUOTES) + 1}`,
    avatarColor: colors[(i * 3) % colors.length]
  };
});

const THEME_LABELS: Record<string, Loc> = {
  essence: L("Essence", "الجوهر", "Essence"),
  luxury: L("Luxury Escape", "هروب فاخر", "Évasion de luxe"),
  romance: L("Romance", "رومانسية", "Romance"),
  adventure: L("Adventure", "مغامرة", "Aventure"),
  culture: L("Cultural Discovery", "اكتشاف ثقافي", "Découverte culturelle"),
  honeymoon: L("Honeymoon", "شهر العسل", "Lune de miel"),
  desert: L("Desert Journey", "رحلة صحراوية", "Voyage désert"),
  heritage: L("Heritage Journey", "رحلة تراثية", "Voyage patrimonial"),
  island: L("Island Escape", "هروب إلى الجزر", "Évasion insulaire")
};

const PACKAGE_TITLES: Record<string, Loc> = {
  "thailand-essence": L("Thailand Essence", "جوهر تايلاند", "Essence de Thaïlande"),
  "andaman-island-escape": L("Andaman Island Escape", "هروب جزر أندامان", "Évasion des îles Andaman"),
  "thailand-honeymoon": L("Thailand Honeymoon", "شهر العسل في تايلاند", "Lune de miel en Thaïlande"),
  "northern-thailand-journey": L("Northern Thailand Journey", "رحلة شمال تايلاند", "Voyage dans le Nord de la Thaïlande")
};

export function packageTitleLoc(pkg: (typeof packages)[number]): Loc {
  const custom = PACKAGE_TITLES[pkg.slug];
  if (custom) return custom;
  const d = destinations.find((x) => x.id === pkg.destinationId);
  const theme = THEME_LABELS[pkg.theme] || L("Journey", "رحلة", "Voyage");
  const place = d ? d.name : L("Thailand", "تايلاند", "Thaïlande");
  return {
    en: `${place.en} ${theme.en}`,
    ar: `${theme.ar} في ${place.ar}`,
    fr: `${place.fr} · ${theme.fr}`
  };
}

const methods = ["Visa", "Mastercard", "PayPal", "Apple Pay", "Bank transfer"];
const statuses: Booking["status"][] = [
  "completed", "completed", "completed", "completed", "completed", "completed", "completed", "completed",
  "cancelled", "cancelled", "refunded", "refunded",
  "pending", "awaiting", "pending", "awaiting",
  "confirmed", "confirmed", "confirmed", "confirmed", "confirmed", "confirmed", "confirmed", "confirmed", "confirmed"
];

function makeBooking(i: number): Booking {
  const useTour = i % 5 !== 3;
  const t = tours[(i * 3) % tours.length];
  const pkg = packages[i % packages.length];
  const hotel = hotels[i % hotels.length];
  const type: Booking["itemType"] = useTour ? "tour" : i % 2 === 0 ? "package" : "hotel";
  const itemName: Loc = type === "tour" ? t.title : type === "package" ? packageTitleLoc(pkg) : hotel.name;
  const image = type === "tour" ? t.image : type === "package" ? pkg.image : hotel.image;
  const unitPrice = type === "tour" ? t.price : type === "package" ? pkg.price : hotel.price;
  const adults = 1 + (i % 3);
  const children = i % 4 === 0 ? 1 : 0;
  const nights = type === "hotel" ? 3 : undefined;
  const extras = i % 3 === 0 ? ["airportTransfer"] : i % 5 === 0 ? ["privateGuide", "photoPackage"] : [];
  const promoPercent = i % 6 === 0 ? 10 : 0;
  const p = calcPrice({ itemType: type, unitPrice, adults, children, nights, extras, promoPercent });
  const upcoming = i < 17;
  const start = upcoming ? addDays("2026-12-11", 18 + i * 11) : addDays("2026-12-11", -(30 + i * 13));
  const end = addDays(start, type === "hotel" ? 3 : type === "package" ? pkg.days - 1 : t.days - 1);
  const status = statuses[i];
  const cust = i === 0 || i === 5 ? customers[0] : customers[(i * 2) % customers.length];
  const currency = (["USD", "AED", "SAR", "EUR", "THB"] as const)[i % 5];
  return {
    ref: `ROAM-2026-${String(1001 + i)}`,
    itemType: type,
    itemId: type === "tour" ? t.slug : type === "package" ? pkg.slug : hotel.slug,
    itemName,
    image,
    startDate: iso(start),
    endDate: iso(end),
    adults,
    children,
    infants: 0,
    guests: adults + children,
    nights,
    room: type === "hotel" ? "deluxe" : undefined,
    extras,
    leadName: cust.name,
    email: cust.email,
    phone: cust.phone,
    country: cust.country,
    promoCode: promoPercent ? "ROAMLY10" : undefined,
    subtotal: p.subtotal,
    discount: p.discount,
    taxes: Math.round((p.taxes + p.service) * 100) / 100,
    total: p.total,
    currency,
    status,
    payment: {
      method: methods[i % methods.length],
      status: status === "refunded" ? "refunded" : status === "completed" || status === "confirmed" ? "paid" : "pending",
      reference: `TXN-${String(880000 + i * 37)}`,
      amount: p.total,
      currency,
      date: iso(addDays(start, -7))
    },
    createdAt: new Date(addDays(start, -14)).toISOString(),
    requests: i % 7 === 0 ? "Please arrange a quiet room and a late check-in." : ""
  };
}

export const seedBookings: Booking[] = Array.from({ length: 25 }, (_, i) => makeBooking(i));

for (const c of customers) {
  const own = seedBookings.filter((b) => b.email === c.email);
  c.bookings = own.length;
  c.spent = Math.round(own.filter((b) => !["cancelled", "refunded"].includes(b.status)).reduce((s, b) => s + b.total, 0));
}

export const galleryFor = (destId: string) => {
  const d = tours.find((t) => t.destinationId === destId);
  return d ? d.gallery : [img("dest/bangkok.webp")];
};
