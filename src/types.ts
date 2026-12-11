export type Lang = "ar" | "fr" | "en";
export type Loc = Record<Lang, string>;

export type Region = "asia" | "europe" | "middle-east" | "africa" | "indian-ocean";

export type TourCategory =
  | "adventure" | "culture" | "food" | "nature" | "luxury" | "family"
  | "romantic" | "heritage" | "island" | "city" | "desert" | "water";

export type Currency = "USD" | "AED" | "SAR" | "EUR" | "THB";
export type BookingStatus = "pending" | "awaiting" | "confirmed" | "cancelled" | "completed" | "refunded";
export type ItemType = "tour" | "package" | "hotel";
export type Role = "customer" | "admin";

export interface Destination {
  id: string;
  name: Loc;
  country: Loc;
  region: Region;
  tagline: Loc;
  description: Loc;
  bestTime: Loc;
  attractions: Loc[];
  activities: string[];
  image: string;
  coords: [number, number];
  rating: number;
  priceFrom: number;
  featured?: boolean;
  style: string[];
}

export interface Tour {
  id: string;
  slug: string;
  title: Loc;
  destinationId: string;
  category: TourCategory;
  image: string;
  gallery: string[];
  days: number;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  capacity: number;
  groupType: "group" | "private";
  languages: string[];
  featured?: boolean;
  badge?: "bestseller" | "new" | "offer";
  published: boolean;
  createdAt: string;
}

export interface Hotel {
  id: string;
  slug: string;
  name: Loc;
  destinationId: string;
  type: "luxury" | "resort" | "boutique" | "budget" | "beach" | "family";
  stars: number;
  guestRating: number;
  reviews: number;
  price: number;
  image: string;
  amenities: string[];
  rooms: { key: string; price: number; size: number; guests: number }[];
  featured?: boolean;
}

export interface Package {
  id: string;
  slug: string;
  destinationId: string;
  theme: string;
  days: number;
  nights: number;
  price: number;
  oldPrice?: number;
  image: string;
  destinationIds: string[];
  hotelIds: string[];
  tourIds: string[];
  rating: number;
  reviews: number;
  featured?: boolean;
}

export interface Review {
  id: string;
  tourId: string;
  name: string;
  country: string;
  rating: number;
  date: string;
  quoteKey: string;
  text?: string;
  avatarColor: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  country: string;
  phone: string;
  joined: string;
  status: "active" | "blocked";
  bookings: number;
  spent: number;
  avatarColor: string;
}

export interface Traveler {
  id: string;
  name: string;
  relation: string;
  passport: string;
  dob: string;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  country?: string;
  avatarColor: string;
  createdAt: string;
  travelers: Traveler[];
  prefs: { lang: Lang; currency: Currency; notifications: boolean; marketing: boolean };
}

export interface PaymentInfo {
  method: string;
  status: "paid" | "pending" | "refunded";
  reference: string;
  amount: number;
  currency: Currency;
  date: string;
}

export interface Booking {
  ref: string;
  itemType: ItemType;
  itemId: string;
  itemName: Loc;
  image: string;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  infants: number;
  guests: number;
  nights?: number;
  room?: string;
  extras: string[];
  leadName: string;
  email: string;
  phone: string;
  country: string;
  requests?: string;
  promoCode?: string;
  subtotal: number;
  discount: number;
  taxes: number;
  total: number;
  currency: Currency;
  status: BookingStatus;
  payment: PaymentInfo;
  createdAt: string;
}

export interface Coupon {
  code: string;
  percent: number;
  active: boolean;
  uses: number;
  maxUses: number;
  minSpend: number;
  expires: string;
}

export interface SiteSettings {
  brandTagline: string;
  supportEmail: string;
  phone: string;
  address: string;
  defaultCurrency: Currency;
  demoMode: boolean;
  hiddenSections: string[];
}

export interface Credit {
  slug: string;
  file: string;
  artist: string;
  license: string;
  page: string;
  source: string;
}
