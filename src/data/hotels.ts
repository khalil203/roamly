import type { Hotel } from "../types";
import { L, img } from "./helpers";
import { destinations } from "./destinations";

const allHotels: Hotel[] = [
  {
    id: "mandarin-bangkok", slug: "mandarin-oriental-bangkok", name: L("Mandarin Oriental Bangkok", "ماندارين أورينتال بانكوك", "Mandarin Oriental Bangkok"),
    destinationId: "bangkok", type: "luxury", stars: 5, guestRating: 9.4, reviews: 1820, price: 420,
    image: img("hotels/mandarin-bangkok.webp"), amenities: ["spa", "pool", "wifi", "breakfast", "gym", "bar", "airport"],
    rooms: [{ key: "deluxe", price: 420, size: 42, guests: 2 }, { key: "suite", price: 780, size: 68, guests: 3 }, { key: "villa", price: 1200, size: 120, guests: 4 }], featured: true
  },
  {
    id: "sri-panwa", slug: "sri-panwa-phuket", name: L("Sri Panwa Phuket", "سري بانوا بوكيت", "Sri Panwa Phuket"),
    destinationId: "phuket", type: "resort", stars: 5, guestRating: 9.2, reviews: 1260, price: 380,
    image: img("hotels/sri-panwa.webp"), amenities: ["pool", "beach", "spa", "wifi", "breakfast", "bar"],
    rooms: [{ key: "deluxe", price: 380, size: 55, guests: 2 }, { key: "suite", price: 620, size: 82, guests: 3 }, { key: "villa", price: 980, size: 140, guests: 4 }]
  },
  {
    id: "four-seasons-paris", slug: "four-seasons-george-v", name: L("Four Seasons George V", "فور سيزونز جورج الخامس", "Four Seasons George V"),
    destinationId: "paris", type: "luxury", stars: 5, guestRating: 9.6, reviews: 2140, price: 950,
    image: img("hotels/four-seasons-paris.webp"), amenities: ["spa", "wifi", "breakfast", "gym", "restaurant", "bar"],
    rooms: [{ key: "deluxe", price: 950, size: 45, guests: 2 }, { key: "suite", price: 1650, size: 75, guests: 3 }, { key: "villa", price: 2400, size: 150, guests: 4 }], featured: true
  },
  {
    id: "burj-al-arab", slug: "burj-al-arab", name: L("Burj Al Arab Jumeirah", "برج العرب جميرا", "Burj Al Arab Jumeirah"),
    destinationId: "dubai", type: "luxury", stars: 5, guestRating: 9.5, reviews: 3320, price: 1350,
    image: img("hotels/burj-al-arab.webp"), amenities: ["pool", "beach", "spa", "wifi", "breakfast", "butler", "restaurant"],
    rooms: [{ key: "deluxe", price: 1350, size: 170, guests: 2 }, { key: "suite", price: 2100, size: 220, guests: 4 }, { key: "villa", price: 3600, size: 350, guests: 6 }], featured: true
  },
  {
    id: "qasr-al-sarab", slug: "qasr-al-sarab", name: L("Qasr Al Sarab Desert Resort", "قصر السراب الصحراوي", "Qasr Al Sarab Desert Resort"),
    destinationId: "abu-dhabi", type: "resort", stars: 5, guestRating: 9.3, reviews: 980, price: 620,
    image: img("hotels/qasr-al-sarab.webp"), amenities: ["pool", "spa", "wifi", "breakfast", "desert", "restaurant"],
    rooms: [{ key: "deluxe", price: 620, size: 48, guests: 2 }, { key: "suite", price: 980, size: 78, guests: 3 }, { key: "villa", price: 1600, size: 160, guests: 5 }]
  },
  {
    id: "habitas-alula", slug: "habitas-alula", name: L("Habitas AlUla", "هابيتاس العُلا", "Habitas AlUla"),
    destinationId: "alula", type: "boutique", stars: 5, guestRating: 9.0, reviews: 640, price: 540,
    image: img("hotels/habitas-alula.webp"), amenities: ["pool", "spa", "wifi", "breakfast", "desert", "wellness"],
    rooms: [{ key: "deluxe", price: 540, size: 38, guests: 2 }, { key: "suite", price: 860, size: 62, guests: 3 }, { key: "villa", price: 1400, size: 120, guests: 4 }]
  },
  {
    id: "hoshinoya-kyoto", slug: "hoshinoya-kyoto", name: L("Hoshinoya Kyoto", "هوشينويا كيوتو", "Hoshinoya Kyoto"),
    destinationId: "kyoto", type: "boutique", stars: 5, guestRating: 9.4, reviews: 470, price: 780,
    image: img("hotels/hoshinoya-kyoto.webp"), amenities: ["onsen", "wifi", "breakfast", "garden", "restaurant"],
    rooms: [{ key: "deluxe", price: 780, size: 44, guests: 2 }, { key: "suite", price: 1180, size: 70, guests: 3 }, { key: "villa", price: 1800, size: 110, guests: 4 }], featured: true
  },
  {
    id: "soneva-jani", slug: "soneva-jani", name: L("Soneva Jani", "سونيفا جاني", "Soneva Jani"),
    destinationId: "maldives", type: "resort", stars: 5, guestRating: 9.7, reviews: 890, price: 1650,
    image: img("hotels/soneva-jani.webp"), amenities: ["pool", "beach", "spa", "wifi", "breakfast", "diving", "butler"],
    rooms: [{ key: "villa", price: 1650, size: 180, guests: 2 }, { key: "suite", price: 2350, size: 260, guests: 4 }, { key: "deluxe", price: 3100, size: 380, guests: 5 }], featured: true
  },
  {
    id: "chalet-zermatt", slug: "chalet-zermatt-peak", name: L("Chalet Zermatt Peak", "شاليه تسيرمات بيك", "Chalet Zermatt Peak"),
    destinationId: "zermatt", type: "luxury", stars: 5, guestRating: 9.3, reviews: 310, price: 890,
    image: img("hotels/chalet-zermatt.webp"), amenities: ["spa", "wifi", "breakfast", "fireplace", "ski", "restaurant"],
    rooms: [{ key: "deluxe", price: 890, size: 40, guests: 2 }, { key: "suite", price: 1350, size: 65, guests: 4 }, { key: "villa", price: 2200, size: 180, guests: 10 }]
  },
  {
    id: "riad-marrakech", slug: "riad-yasmine", name: L("Riad Yasmine", "رياض ياسمين", "Riad Yasmine"),
    destinationId: "marrakech", type: "boutique", stars: 4, guestRating: 8.9, reviews: 1200, price: 240,
    image: img("hotels/riad-marrakech.webp"), amenities: ["pool", "wifi", "breakfast", "rooftop", "hammam"],
    rooms: [{ key: "deluxe", price: 240, size: 24, guests: 2 }, { key: "suite", price: 380, size: 36, guests: 3 }, { key: "family", price: 520, size: 55, guests: 5 }]
  },
  {
    id: "il-san-pietro", slug: "il-san-pietro-positano", name: L("Il San Pietro di Positano", "إل سان بيترو دي بوزيتانو", "Il San Pietro di Positano"),
    destinationId: "amalfi", type: "luxury", stars: 5, guestRating: 9.5, reviews: 780, price: 980,
    image: img("hotels/il-san-pietro.webp"), amenities: ["pool", "beach", "wifi", "breakfast", "restaurant", "boats"],
    rooms: [{ key: "deluxe", price: 980, size: 35, guests: 2 }, { key: "suite", price: 1480, size: 55, guests: 3 }, { key: "villa", price: 2400, size: 90, guests: 4 }]
  },
  {
    id: "negresco", slug: "hotel-negresco", name: L("Hotel Negresco", "فندق نيغريسكو", "Hôtel Negresco"),
    destinationId: "nice", type: "boutique", stars: 5, guestRating: 8.8, reviews: 1950, price: 520,
    image: img("hotels/negresco.webp"), amenities: ["beach", "wifi", "breakfast", "restaurant", "bar", "spa"],
    rooms: [{ key: "deluxe", price: 520, size: 30, guests: 2 }, { key: "suite", price: 820, size: 50, guests: 3 }, { key: "family", price: 990, size: 70, guests: 4 }]
  }
];

export const hotels = allHotels.filter((h) => destinations.some((d) => d.id === h.destinationId));
export const hotelBySlug = (slug: string) => hotels.find((h) => h.slug === slug);
