import type { Package } from "../types";
import { img } from "./helpers";
import { destinations } from "./destinations";

const allPackages: Package[] = [
  { id: "pkg-thailand", slug: "thailand-essence", destinationId: "bangkok", theme: "essence", days: 5, nights: 4, price: 2490, oldPrice: 2890, image: img("dest/bangkok.webp"), destinationIds: ["bangkok", "phuket", "chiang-mai"], hotelIds: ["mandarin-bangkok", "sri-panwa"], tourIds: ["tour-01", "tour-04", "tour-08"], rating: 4.9, reviews: 412, featured: true },
  { id: "pkg-andaman", slug: "andaman-island-escape", destinationId: "phuket", theme: "island", days: 6, nights: 5, price: 2590, oldPrice: 2890, image: img("dest/krabi.webp"), destinationIds: ["phuket", "krabi"], hotelIds: ["sri-panwa"], tourIds: ["tour-04", "tour-06", "tour-07"], rating: 4.9, reviews: 268, featured: true },
  { id: "pkg-honeymoon", slug: "thailand-honeymoon", destinationId: "phuket", theme: "honeymoon", days: 6, nights: 5, price: 3390, oldPrice: 3790, image: img("dest/phuket.webp"), destinationIds: ["phuket", "krabi"], hotelIds: ["sri-panwa"], tourIds: ["tour-05", "tour-07"], rating: 5.0, reviews: 176, featured: true },
  { id: "pkg-north", slug: "northern-thailand-journey", destinationId: "chiang-mai", theme: "culture", days: 5, nights: 4, price: 1790, oldPrice: 1990, image: img("dest/chiang-mai.webp"), destinationIds: ["bangkok", "chiang-mai"], hotelIds: ["mandarin-bangkok"], tourIds: ["tour-01", "tour-09", "tour-10"], rating: 4.8, reviews: 142 },
  { id: "pkg-dubai", slug: "dubai-luxury-escape", destinationId: "dubai", theme: "luxury", days: 4, nights: 3, price: 1890, image: img("dest/dubai.webp"), destinationIds: ["dubai"], hotelIds: ["burj-al-arab"], tourIds: ["tour-16", "tour-17"], rating: 4.8, reviews: 356, featured: true },
  { id: "pkg-paris", slug: "paris-romance", destinationId: "paris", theme: "romance", days: 5, nights: 4, price: 2690, oldPrice: 2990, image: img("dest/paris.webp"), destinationIds: ["paris"], hotelIds: ["four-seasons-paris"], tourIds: ["tour-11", "tour-12"], rating: 4.9, reviews: 289, featured: true },
  { id: "pkg-swiss", slug: "swiss-alps-adventure", destinationId: "zermatt", theme: "adventure", days: 6, nights: 5, price: 3290, image: img("dest/zermatt.webp"), destinationIds: ["zermatt"], hotelIds: ["chalet-zermatt"], tourIds: ["tour-27"], rating: 4.8, reviews: 198 },
  { id: "pkg-japan", slug: "japan-cultural-discovery", destinationId: "kyoto", theme: "culture", days: 7, nights: 6, price: 3890, image: img("dest/kyoto.webp"), destinationIds: ["kyoto"], hotelIds: ["hoshinoya-kyoto"], tourIds: ["tour-23", "tour-24"], rating: 4.9, reviews: 231, featured: true },
  { id: "pkg-maldives", slug: "maldives-honeymoon", destinationId: "maldives", theme: "honeymoon", days: 5, nights: 4, price: 4190, oldPrice: 4590, image: img("dest/maldives.webp"), destinationIds: ["maldives"], hotelIds: ["soneva-jani"], tourIds: ["tour-25", "tour-26"], rating: 5.0, reviews: 176 },
  { id: "pkg-morocco", slug: "morocco-desert-adventure", destinationId: "marrakech", theme: "desert", days: 6, nights: 5, price: 2190, image: img("dest/marrakech.webp"), destinationIds: ["marrakech"], hotelIds: ["riad-marrakech"], tourIds: ["tour-28"], rating: 4.7, reviews: 164 },
  { id: "pkg-saudi", slug: "saudi-heritage-journey", destinationId: "alula", theme: "heritage", days: 5, nights: 4, price: 2390, image: img("dest/alula.webp"), destinationIds: ["alula", "jeddah"], hotelIds: ["habitas-alula"], tourIds: ["tour-21", "tour-22"], rating: 4.8, reviews: 142 }
];

export const packages = allPackages.filter((p) => destinations.some((d) => d.id === p.destinationId));
export const packageBySlug = (slug: string) => packages.find((p) => p.slug === slug);
