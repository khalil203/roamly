import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type {
  AppUser, Booking, Coupon, Currency, Lang, Review, SiteSettings, Tour
} from "../types";
import { DICTS, dirFor, fill, type Dict } from "../i18n";
import { tours as seedTours } from "../data/tours";
import { coupons as seedCoupons, settings as seedSettings, seedBookings, DEMO_ADMIN, DEMO_CUSTOMER, customers } from "../data/misc";

const STORAGE_KEY = "roamly.v1";

export interface Toast { id: number; message: string; type: "success" | "error" | "info" }

interface PersistShape {
  lang: Lang;
  currency: Currency;
  wishlist: string[];
  bookings: Booking[];
  user: AppUser | null;
  reviews: Review[];
  coupons: Coupon[];
  tours: Tour[];
  settings: SiteSettings;
}

interface AppCtx extends PersistShape {
  dir: "rtl" | "ltr";
  t: Dict;
  tr: (template: string, vars?: Record<string, string | number>) => string;
  toasts: Toast[];
  setLang: (l: Lang) => void;
  setCurrency: (c: Currency) => void;
  toggleWishlist: (id: string) => boolean;
  isWished: (id: string) => boolean;
  addBooking: (b: Booking) => void;
  updateBooking: (ref: string, patch: Partial<Booking>) => void;
  cancelBooking: (ref: string) => void;
  login: (email: string, role?: "customer" | "admin") => AppUser;
  logout: () => void;
  updateUser: (patch: Partial<AppUser>) => void;
  addReview: (r: Review) => void;
  saveTour: (tour: Tour) => void;
  removeTour: (id: string) => void;
  saveCoupon: (c: Coupon) => void;
  removeCoupon: (code: string) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  resetAll: () => void;
  notify: (message: string, type?: Toast["type"]) => void;
  dismissToast: (id: number) => void;
}

const Ctx = createContext<AppCtx | null>(null);

function loadPersisted(): Partial<PersistShape> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<PersistShape>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

const makeCustomerUser = (): AppUser => {
  const c = DEMO_CUSTOMER;
  return {
    id: `usr-${c.id}`,
    name: c.name,
    email: c.email,
    role: "customer",
    phone: c.phone,
    country: c.country,
    avatarColor: c.avatarColor,
    createdAt: `${c.joined}T09:00:00.000Z`,
    travelers: [
      { id: "trv-1", name: "Layla Al-Farsi", relation: "Self", passport: "", dob: "1991-04-18" },
      { id: "trv-2", name: "Omar Al-Farsi", relation: "Spouse", passport: "", dob: "1989-09-02" }
    ],
    prefs: { lang: "ar", currency: "USD", notifications: true, marketing: false }
  };
};

const makeAdminUser = (): AppUser => ({
  id: DEMO_ADMIN.id,
  name: DEMO_ADMIN.name,
  email: DEMO_ADMIN.email,
  role: "admin",
  phone: DEMO_ADMIN.phone,
  country: DEMO_ADMIN.country,
  avatarColor: DEMO_ADMIN.avatarColor,
  createdAt: DEMO_ADMIN.createdAt,
  travelers: [],
  prefs: { lang: "en", currency: "USD", notifications: true, marketing: false }
});

export function AppProvider({ children }: { children: ReactNode }) {
  const persisted = useRef<Partial<PersistShape>>(loadPersisted());

  const [lang, setLangState] = useState<Lang>(persisted.current.lang ?? "ar");
  const [currency, setCurrencyState] = useState<Currency>(persisted.current.currency ?? "USD");
  const [wishlist, setWishlist] = useState<string[]>(persisted.current.wishlist ?? ["thai-temples-krabi", "kyoto-gion-evening"]);
  const [bookings, setBookings] = useState<Booking[]>(persisted.current.bookings ?? seedBookings);
  const [user, setUser] = useState<AppUser | null>(persisted.current.user ?? null);
  const [reviews, setReviews] = useState<Review[]>(persisted.current.reviews ?? []);
  const [coupons, setCoupons] = useState<Coupon[]>(persisted.current.coupons ?? seedCoupons);
  const [tours, setTours] = useState<Tour[]>(persisted.current.tours ?? seedTours);
  const [settings, setSettings] = useState<SiteSettings>(persisted.current.settings ?? seedSettings);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const t = DICTS[lang];
  const dir = dirFor(lang);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dir;
    document.title = lang === "ar" ? "ROAMLY — اكتشف أبعد" : lang === "fr" ? "ROAMLY — Découvrir plus loin" : "ROAMLY — Discover Beyond";
  }, [lang, dir]);

  useEffect(() => {
    const payload: PersistShape = { lang, currency, wishlist, bookings, user, reviews, coupons, tours, settings };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* storage full or unavailable */
    }
  }, [lang, currency, wishlist, bookings, user, reviews, coupons, tours, settings]);

  const notify = useCallback((message: string, type: Toast["type"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list, { id, message, type }]);
    window.setTimeout(() => setToasts((list) => list.filter((x) => x.id !== id)), 3200);
  }, []);

  const dismissToast = useCallback((id: number) => setToasts((list) => list.filter((x) => x.id !== id)), []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    setUser((u) => (u ? { ...u, prefs: { ...u.prefs, lang: l } } : u));
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    setUser((u) => (u ? { ...u, prefs: { ...u.prefs, currency: c } } : u));
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    let added = false;
    setWishlist((list) => {
      if (list.includes(id)) return list.filter((x) => x !== id);
      added = true;
      return [...list, id];
    });
    return added;
  }, []);

  const isWished = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const addBooking = useCallback((b: Booking) => setBookings((list) => [b, ...list]), []);
  const updateBooking = useCallback((ref: string, patch: Partial<Booking>) => {
    setBookings((list) => list.map((b) => (b.ref === ref ? { ...b, ...patch } : b)));
  }, []);
  const cancelBooking = useCallback((ref: string) => {
    setBookings((list) => list.map((b) => (b.ref === ref ? { ...b, status: "cancelled", payment: { ...b.payment, status: "refunded" } } : b)));
  }, []);

  const login = useCallback((email: string, role: "customer" | "admin" = "customer") => {
    const base = role === "admin" ? makeAdminUser() : makeCustomerUser();
    const known = customers.find((c) => c.email.toLowerCase() === email.toLowerCase());
    const account: AppUser = known
      ? { ...base, name: known.name, email: known.email, phone: known.phone, country: known.country, avatarColor: known.avatarColor }
      : { ...base, email: email || base.email };
    setUser(account);
    return account;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const updateUser = useCallback((patch: Partial<AppUser>) => {
    setUser((u) => (u ? { ...u, ...patch, prefs: { ...u.prefs, ...(patch.prefs ?? {}) } } : u));
  }, []);

  const addReview = useCallback((r: Review) => setReviews((list) => [r, ...list]), []);

  const saveTour = useCallback((tour: Tour) => {
    setTours((list) => {
      const found = list.some((x) => x.id === tour.id);
      return found ? list.map((x) => (x.id === tour.id ? tour : x)) : [tour, ...list];
    });
  }, []);
  const removeTour = useCallback((id: string) => setTours((list) => list.filter((x) => x.id !== id)), []);

  const saveCoupon = useCallback((c: Coupon) => {
    setCoupons((list) => {
      const found = list.some((x) => x.code === c.code);
      return found ? list.map((x) => (x.code === c.code ? c : x)) : [c, ...list];
    });
  }, []);
  const removeCoupon = useCallback((code: string) => setCoupons((list) => list.filter((x) => x.code !== code)), []);

  const updateSettings = useCallback((patch: Partial<SiteSettings>) => {
    setSettings((s) => ({ ...s, ...patch }));
  }, []);

  const resetAll = useCallback(() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* storage blocked */ }
    setLangState("ar");
    setCurrencyState("USD");
    setWishlist([]);
    setBookings(seedBookings);
    setUser(null);
    setReviews([]);
    setCoupons(seedCoupons);
    setTours(seedTours);
    setSettings(seedSettings);
  }, []);

  const tr = useCallback((template: string, vars?: Record<string, string | number>) => fill(template, vars), []);

  const value = useMemo<AppCtx>(() => ({
    lang, dir, t, tr, currency, wishlist, bookings, user, reviews, coupons, tours, settings, toasts,
    setLang, setCurrency, toggleWishlist, isWished, addBooking, updateBooking, cancelBooking,
    login, logout, updateUser, addReview, saveTour, removeTour, saveCoupon, removeCoupon,
    updateSettings, resetAll, notify, dismissToast
  }), [lang, dir, t, tr, currency, wishlist, bookings, user, reviews, coupons, tours, settings, toasts,
    setLang, setCurrency, toggleWishlist, isWished, addBooking, updateBooking, cancelBooking,
    login, logout, updateUser, addReview, saveTour, removeTour, saveCoupon, removeCoupon,
    updateSettings, resetAll, notify, dismissToast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
