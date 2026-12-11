import { Link } from "react-router-dom";
import { ArrowUpRight, Heart, MapPin, Clock, Users, Star, Utensils, Wifi, Waves, Sparkles, BedDouble } from "lucide-react";
import type { Destination, Hotel, Package, Tour } from "../../types";
import { useApp } from "../../store/AppContext";
import { pick, Rating, Price } from "../ui";
import { destinations } from "../../data/destinations";
import { tours } from "../../data/tours";

export function WishButton({ id, className = "" }: { id: string; className?: string }) {
  const { isWished, toggleWishlist, t, notify } = useApp();
  const active = isWished(id);
  return (
    <button type="button" aria-label={t.nav.wishlist} aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = toggleWishlist(id);
        notify(added ? t.toursPage.saved : t.toursPage.removed, added ? "success" : "info");
      }}
      className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition ${active ? "bg-gold text-navy" : "bg-white/85 text-navy hover:bg-white"} ${className}`}>
      <Heart size={16} className={active ? "fill-navy" : ""} />
    </button>
  );
}

export function TourCard({ tour }: { tour: Tour }) {
  const { lang, t } = useApp();
  const dest = destinations.find((d) => d.id === tour.destinationId);
  const badge = tour.badge === "bestseller" ? t.toursPage.badgeBestseller : tour.badge === "new" ? t.toursPage.badgeNew : tour.badge === "offer" ? t.toursPage.badgeOffer : "";
  return (
    <article className="group card card-hover overflow-hidden">
      <Link to={`/tours/${tour.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img src={tour.image} alt={pick(tour.title, lang)} loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <div className="flex flex-wrap gap-1.5">
              {badge && <span className={tour.badge === "offer" ? "badge-red" : "badge-gold"}>{badge}</span>}
              {tour.groupType === "private" && <span className="badge bg-navy/80 text-white backdrop-blur">{t.tourPage.badgePrivate}</span>}
            </div>
            <WishButton id={tour.id} />
          </div>
        </div>
      </Link>
      <div className="p-5">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-soft">
          <MapPin size={12} className="text-gold-3" />
          {dest ? pick(dest.name, lang) : ""}
          <span className="text-navy/20">•</span>
          <span className="font-semibold normal-case tracking-normal text-slate-soft">{t.toursPage.dayTour.replace("{n}", String(tour.days))}</span>
        </div>
        <Link to={`/tours/${tour.slug}`}>
          <h3 className="line-clamp-2 min-h-[3.2rem] text-[17px] font-bold leading-snug text-navy transition group-hover:text-gold-3">
            {pick(tour.title, lang)}
          </h3>
        </Link>
        <div className="mt-3 flex items-center justify-between border-t border-navy/8 pt-3">
          <Rating value={tour.rating} count={tour.reviews} />
          <div className="text-end">
            <Price usd={tour.price} strike={tour.oldPrice} className="text-base text-navy" />
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{t.common.perPerson}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DestinationCard({ dest, tall = false }: { dest: Destination; tall?: boolean }) {
  const { lang, t } = useApp();
  const count = tours.filter((x) => x.destinationId === dest.id).length;
  return (
    <Link to={`/destinations/${dest.id}`} className={`group relative block overflow-hidden rounded-3xl ${tall ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
      <img src={dest.image} alt={pick(dest.name, lang)} loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-transparent opacity-90" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-2">{pick(dest.country, lang)}</p>
        <div className="mt-1 flex items-end justify-between gap-3">
          <h3 className="text-2xl font-bold">{pick(dest.name, lang)}</h3>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur transition group-hover:bg-gold group-hover:text-navy">
            <ArrowUpRight size={16} className="rtl:-scale-x-100" />
          </span>
        </div>
        <p className="mt-1 line-clamp-1 text-xs text-white/70">{pick(dest.tagline, lang)}</p>
        <p className="mt-3 text-[11px] font-semibold text-white/60">{t.experiencesPage.toursCount.replace("{n}", String(count))}</p>
      </div>
    </Link>
  );
}

const amenityIcon: Record<string, typeof Wifi> = {
  wifi: Wifi, pool: Waves, spa: Sparkles, breakfast: Utensils, restaurant: Utensils, beach: Waves, diving: Waves
};

export function HotelCard({ hotel }: { hotel: Hotel }) {
  const { lang, t } = useApp();
  const dest = destinations.find((d) => d.id === hotel.destinationId);
  return (
    <article className="group card card-hover overflow-hidden">
      <Link to={`/hotels/${hotel.slug}`} className="relative block aspect-[16/11] overflow-hidden">
        <img src={hotel.image} alt={pick(hotel.name, lang)} loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute start-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-navy backdrop-blur">
          <Star size={11} className="fill-gold text-gold" /> {hotel.stars}
        </span>
        <span className="absolute end-3 top-3 rounded-full bg-navy/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur">
          {t.hotelsPage[hotel.type]}
        </span>
      </Link>
      <div className="p-5">
        <p className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-slate-soft">
          <MapPin size={11} className="text-gold-3" /> {dest ? pick(dest.name, lang) : ""}
        </p>
        <Link to={`/hotels/${hotel.slug}`}>
          <h3 className="line-clamp-1 text-[17px] font-bold text-navy transition group-hover:text-gold-3">{pick(hotel.name, lang)}</h3>
        </Link>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {hotel.amenities.slice(0, 3).map((a) => {
            const Icon = amenityIcon[a] || Star;
            return (
              <span key={a} className="inline-flex items-center gap-1 rounded-full bg-ivory px-2 py-1 text-[10px] font-semibold text-slate-soft">
                <Icon size={11} className="text-gold-3" /> {(t.amenities as Record<string, string>)[a] || a}
              </span>
            );
          })}
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-navy/8 pt-3">
          <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
            <span className="rounded-md bg-emerald-600 px-1.5 py-0.5 text-white">{hotel.guestRating.toFixed(1)}</span>
            {t.score.excellent}
          </span>
          <div className="text-end">
            <Price usd={hotel.price} className="text-base text-navy" />
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{t.common.perNight}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function PackageCard({ pkg, title }: { pkg: Package; title: string }) {
  const { t, lang } = useApp();
  const dest = destinations.find((d) => d.id === pkg.destinationId);
  return (
    <article className="group card card-hover overflow-hidden sm:flex">
      <Link to={`/packages/${pkg.slug}`} className="relative block aspect-[16/10] overflow-hidden sm:aspect-auto sm:w-2/5 sm:shrink-0">
        <img src={pkg.image} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        {pkg.oldPrice && (
          <span className="absolute start-3 top-3 badge-red">{t.packagesPage.saving.replace("{price}", "")}</span>
        )}
        <span className="absolute end-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-navy backdrop-blur">
          {t.packagesPage.duration.replace("{d}", String(pkg.days)).replace("{n}", String(pkg.nights))}
        </span>
      </Link>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-gold-3">{dest ? pick(dest.name, lang) + " · " : ""}{(t.themes as Record<string, string>)[pkg.theme] || pkg.theme}</p>
          <Link to={`/packages/${pkg.slug}`}>
            <h3 className="mt-1 text-lg font-bold leading-snug text-navy transition group-hover:text-gold-3">{title}</h3>
          </Link>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-semibold text-slate-soft">
            <span className="inline-flex items-center gap-1"><BedDouble size={12} className="text-gold-3" /> {pkg.nights} {t.common.nights}</span>
            <span className="inline-flex items-center gap-1"><Users size={12} className="text-gold-3" /> {pkg.hotelIds.length} {t.packagesPage.hotels}</span>
            <span className="inline-flex items-center gap-1"><Clock size={12} className="text-gold-3" /> {pkg.tourIds.length} {t.packagesPage.tours}</span>
          </div>
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-navy/8 pt-3">
          <Rating value={pkg.rating} count={pkg.reviews} />
          <div className="text-end">
            <Price usd={pkg.price} strike={pkg.oldPrice} className="text-lg text-navy" />
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{t.common.perPerson}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
