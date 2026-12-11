import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BedDouble, CalendarDays, Check, Clock, MapPin, Ruler, ShieldCheck, Star, Users, Wifi, Waves, Sparkles, Utensils, Dumbbell, Wine, Plane, ConciergeBell, Flame, Sun, Bath, Anchor, Baby, Sunset } from "lucide-react";
import { useApp } from "../store/AppContext";
import { hotels } from "../data/hotels";
import { destinations } from "../data/destinations";
import { pick, Breadcrumbs, EmptyState, SectionHead, Price } from "../components/ui";
import { HotelCard } from "../components/cards";
import { calcPrice } from "../lib/pricing";
import { addDays, iso } from "../data/helpers";

const icons: Record<string, typeof Wifi> = {
  spa: Sparkles, pool: Waves, wifi: Wifi, breakfast: Utensils, gym: Dumbbell, bar: Wine,
  airport: Plane, butler: ConciergeBell, restaurant: Utensils, desert: Sun, wellness: Sparkles,
  onsen: Bath, garden: Sun, diving: Waves, ski: Flame, fireplace: Flame, rooftop: Sunset,
  hammam: Bath, boats: Anchor, beach: Waves, family: Baby
};

export default function HotelDetail() {
  const { slug } = useParams();
  const { t, lang, user, notify } = useApp();
  const navigate = useNavigate();
  const hotel = hotels.find((h) => h.slug === slug);
  const dest = hotel ? destinations.find((d) => d.id === hotel.destinationId) : undefined;
  const [room, setRoom] = useState(hotel?.rooms[0]?.key || "deluxe");
  const [checkin, setCheckin] = useState(iso(addDays(new Date(), 3)));
  const [checkout, setCheckout] = useState(iso(addDays(new Date(), 6)));
  const [adults, setAdults] = useState(2);

  const nights = useMemo(() => {
    const a = new Date(checkin).getTime();
    const b = new Date(checkout).getTime();
    return Math.max(1, Math.round((b - a) / 86400000));
  }, [checkin, checkout]);

  if (!hotel || !dest) {
    return <div className="container-x py-24"><EmptyState title={t.hotelsPage.notFound} action={<Link to="/hotels" className="btn-navy">{t.nav.hotels}</Link>} /></div>;
  }

  const activeRoom = hotel.rooms.find((r) => r.key === room) || hotel.rooms[0];
  const price = calcPrice({ itemType: "hotel", unitPrice: activeRoom.price, adults, children: 0, nights, extras: [] });
  const similar = hotels.filter((h) => h.id !== hotel.id && h.destinationId === hotel.destinationId).slice(0, 3);

  const book = () => {
    if (!user) { notify(t.auth.mustLogin, "info"); navigate("/login", { state: { from: `/booking/${hotel.slug}` } }); return; }
    navigate(`/booking/${hotel.slug}?room=${room}&checkin=${checkin}&checkout=${checkout}&adults=${adults}`);
  };

  return (
    <div>
      <section className="container-x pt-6">
        <Breadcrumbs items={[{ label: t.nav.home, to: "/" }, { label: t.nav.hotels, to: "/hotels" }, { label: pick(dest.name, lang), to: `/destinations/${dest.id}` }, { label: pick(hotel.name, lang) }]} />
        <div className="relative mt-4 overflow-hidden rounded-3xl">
          <img src={hotel.image} alt={pick(hotel.name, lang)} className="h-[300px] w-full object-cover sm:h-[480px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
          <div className="absolute start-4 top-4 flex gap-2">
            <span className="badge bg-white/90 text-navy backdrop-blur"><Star size={11} className="fill-gold text-gold" /> {hotel.stars}</span>
            <span className="badge-gold">{(t.hotelTypes as Record<string, string>)[hotel.type]}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gold-2"><MapPin size={13} /> {pick(dest.name, lang)}, {pick(dest.country, lang)}</p>
            <h1 className="mt-2 text-balance text-3xl font-extrabold text-white sm:text-5xl">{pick(hotel.name, lang)}</h1>
            <div className="mt-3 flex items-center gap-2 text-sm text-white/80">
              <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">{hotel.guestRating.toFixed(1)}</span>
              {t.score.excellent} · {hotel.reviews.toLocaleString()} {t.common.reviews}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_370px]">
          <div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-soft"><MapPin size={13} className="text-gold-3" /> {t.hotelsPage.location}</p><p className="mt-1 text-sm font-bold text-navy">{t.hotelsPage.mapHint.replace("{dest}", pick(dest.name, lang))}</p></div>
              <div className="rounded-2xl bg-white p-4"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-soft"><Clock size={13} className="text-gold-3" /> {t.destinationsPage.bestTime}</p><p className="mt-1 text-sm font-bold text-navy">{pick(dest.bestTime, lang)}</p></div>
              <div className="rounded-2xl bg-white p-4"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-soft"><Users size={13} className="text-gold-3" /> {t.hotelsPage.guestRating}</p><p className="mt-1 text-sm font-bold text-navy">{hotel.guestRating.toFixed(1)} / 5</p></div>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-bold text-navy">{t.hotelsPage.facilities}</h2>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {hotel.amenities.map((a) => {
                  const Icon = icons[a] || Check;
                  return (
                    <div key={a} className="flex items-center gap-2.5 rounded-2xl border border-navy/8 bg-white px-3.5 py-3 text-[13px] font-semibold text-navy/80">
                      <Icon size={16} className="text-gold-3" /> {(t.amenities as Record<string, string>)[a] || a}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-bold text-navy">{t.hotelsPage.rooms}</h2>
              <div className="mt-4 space-y-3">
                {hotel.rooms.map((r) => (
                  <button key={r.key} type="button" onClick={() => setRoom(r.key)}
                    className={`flex w-full flex-col gap-3 rounded-2xl border p-4 text-start transition sm:flex-row sm:items-center ${room === r.key ? "border-gold bg-gold/5 ring-2 ring-gold/20" : "border-navy/10 bg-white hover:border-navy/25"}`}>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><BedDouble size={20} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-navy">{(t.roomTypes as Record<string, string>)[r.key] || r.key}</span>
                      <span className="mt-1 flex flex-wrap gap-3 text-[11px] font-semibold text-slate-soft">
                        <span className="inline-flex items-center gap-1"><Ruler size={12} /> {r.size} m²</span>
                        <span className="inline-flex items-center gap-1"><Users size={12} /> {t.hotelsPage.sleeps.replace("{n}", String(r.guests))}</span>
                        <span className="inline-flex items-center gap-1"><Check size={12} className="text-emerald-600" /> {t.amenities.breakfast}</span>
                      </span>
                    </span>
                    <span className="text-end">
                      <Price usd={r.price} className="text-lg text-navy" />
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{t.common.perNight}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside>
            <div className="sticky top-24 card p-5">
              <div className="flex items-center justify-between">
                <div><p className="text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.common.from}</p><Price usd={activeRoom.price} className="text-2xl text-navy" /></div>
                <span className="badge-green">{t.tourPage.freeCancel}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div>
                  <label className="label">{t.hotelsPage.checkIn}</label>
                  <input type="date" value={checkin} min={iso(new Date())} onChange={(e) => { setCheckin(e.target.value); if (new Date(e.target.value) >= new Date(checkout)) setCheckout(iso(addDays(e.target.value, 1))); }} className="input !px-3 !py-2.5 text-xs" />
                </div>
                <div>
                  <label className="label">{t.hotelsPage.checkOut}</label>
                  <input type="date" value={checkout} min={iso(addDays(checkin, 1))} onChange={(e) => setCheckout(e.target.value)} className="input !px-3 !py-2.5 text-xs" />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-ivory px-3 py-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-navy"><CalendarDays size={14} className="text-gold-3" /> {nights} {t.common.nights}</span>
                <span className="flex items-center gap-2 text-xs font-semibold text-navy">
                  <button type="button" onClick={() => setAdults(Math.max(1, adults - 1))} className="h-6 w-6 rounded-full border border-navy/15">−</button>
                  {adults} {t.common.guests}
                  <button type="button" onClick={() => setAdults(Math.min(activeRoom.guests, adults + 1))} className="h-6 w-6 rounded-full border border-navy/15">+</button>
                </span>
              </div>
              <div className="mt-3 space-y-1.5 text-[12px] text-slate-soft">
                <div className="flex justify-between"><span>{t.common.perNight} × {nights}</span><span className="font-semibold text-navy"><Price usd={price.subtotal} /></span></div>
                <div className="flex justify-between"><span>{t.common.taxes}</span><span className="font-semibold text-navy"><Price usd={price.taxes + price.service} /></span></div>
                <div className="flex items-baseline justify-between border-t border-navy/8 pt-2 text-sm font-bold text-navy"><span>{t.hotelsPage.totalStay.replace("{n}", String(nights))}</span><Price usd={price.total} className="text-lg" /></div>
              </div>
              <button type="button" onClick={book} className="btn-gold mt-4 w-full">{t.hotelsPage.bookHotel}</button>
              <p className="mt-2 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-soft"><ShieldCheck size={12} className="text-emerald-600" /> {t.common.secure}</p>
            </div>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="section-pad bg-white">
          <div className="container-x">
            <SectionHead title={t.home.hotelsTitle} action={<Link to={`/hotels?dest=${dest.id}`} className="link-arrow">{t.common.viewAll}</Link>} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{similar.map((h) => <HotelCard key={h.id} hotel={h} />)}</div>
          </div>
        </section>
      )}
    </div>
  );
}
