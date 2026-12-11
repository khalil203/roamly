import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight, CalendarDays, Compass, Leaf, MapPin, Search, ShieldCheck, Sparkles,
  Star, Users, Headphones, BadgeCheck, ArrowUpRight, Quote
} from "lucide-react";
import { useApp } from "../store/AppContext";
import { destinations } from "../data/destinations";
import { tours } from "../data/tours";
import { hotels } from "../data/hotels";
import { packages } from "../data/packages";
import { reviews as seedReviews, packageTitleLoc } from "../data/misc";
import { pick, Rating, SectionHead, Stars, ArrowLink } from "../components/ui";
import { DestinationCard, HotelCard, PackageCard, TourCard } from "../components/cards";
import { img } from "../data/helpers";
import { formatMoney } from "../lib/currency";

type Tab = "tours" | "hotels" | "packages";

export default function Home() {
  const { t, lang, currency, settings, reviews } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("tours");
  const [dest, setDest] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);

  const featuredTours = useMemo(() => tours.filter((x) => x.featured && x.published).slice(0, 6), []);
  const featuredDest = useMemo(() => destinations.filter((d) => d.featured).slice(0, 6), []);
  const featuredHotels = useMemo(() => hotels.filter((h) => h.featured).slice(0, 3), []);
  const featuredPackages = useMemo(() => packages.slice(0, 3), []);
  const allReviews = useMemo(() => [...reviews, ...seedReviews], [reviews]);
  const testimonialReviews = allReviews.filter((r) => ["q1", "q4", "q8"].includes(r.quoteKey)).slice(0, 3);

  const show = (key: string) => !settings.hiddenSections.includes(key);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (dest) params.set("dest", dest);
    if (date) params.set("date", date);
    if (guests) params.set("guests", String(guests));
    navigate(`/${tab}?${params.toString()}`);
  };

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-navy">
        <img src={img("hero.webp")} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/55 to-navy/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-transparent to-transparent rtl:bg-gradient-to-l" />
        <div className="container-x relative pb-28 pt-16 sm:pb-32 sm:pt-24 lg:pb-36 lg:pt-28">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold-2">{t.home.eyebrow}</p>
            <h1 className="text-balance text-[2.6rem] font-extrabold leading-[1.08] text-white sm:text-6xl lg:text-7xl">
              {t.home.titleA} <span className="text-gold-2">{t.home.titleB}</span>
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-[15px] leading-7 text-white/75 sm:text-lg">{t.home.subtitle}</p>
            <div className="mt-7 flex flex-wrap gap-4 text-xs font-semibold text-white/80">
              {[
                { Icon: ShieldCheck, label: t.home.freeCancel },
                { Icon: Compass, label: t.home.localGuides },
                { Icon: BadgeCheck, label: t.home.noHidden }
              ].map(({ Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2">
                  <Icon size={16} className="text-gold" /> {label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mt-10 rounded-[28px] bg-white p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] sm:mt-12">
            <div className="flex gap-1 border-b border-navy/8 px-1 pb-2">
              {([["tours", t.home.searchTours], ["hotels", t.home.searchHotels], ["packages", t.home.searchPackages]] as const).map(([key, label]) => (
                <button key={key} type="button" onClick={() => setTab(key)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${tab === key ? "bg-navy text-white" : "text-navy/60 hover:bg-navy/5"}`}>
                  {label}
                </button>
              ))}
            </div>
            <form onSubmit={submitSearch} className="search-split grid gap-1 p-1 md:grid-cols-[1.25fr_1fr_0.85fr_auto]">
              <label className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
                <MapPin size={18} className="shrink-0 text-gold-3" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.home.where}</span>
                  <select value={dest} onChange={(e) => setDest(e.target.value)}
                    className="mt-0.5 w-full cursor-pointer appearance-none truncate bg-transparent text-sm font-bold text-navy outline-none">
                    <option value="">{t.home.anyDestination}</option>
                    {destinations.map((d) => <option key={d.id} value={d.id}>{pick(d.name, lang)}</option>)}
                  </select>
                </span>
              </label>
              <label className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
                <CalendarDays size={18} className="shrink-0 text-gold-3" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-soft">{tab === "tours" ? t.home.when : t.hotelsPage.checkIn}</span>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                    className="mt-0.5 w-full bg-transparent text-sm font-bold text-navy outline-none" />
                </span>
              </label>
              <label className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
                <Users size={18} className="shrink-0 text-gold-3" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.home.guests}</span>
                  <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-sm font-bold text-navy outline-none">
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => <option key={n} value={n}>{n} {t.common.guests}</option>)}
                  </select>
                </span>
              </label>
              <button type="submit" className="btn-gold md:m-1">
                <Search size={17} /> {t.home.searchCta}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="border-b border-navy/8 bg-white">
        <div className="container-x grid grid-cols-2 gap-6 py-8 sm:grid-cols-4 sm:py-10">
          {[
            { v: "4", l: t.home.statsDestinations },
            { v: "12k+", l: t.home.statsTravellers },
            { v: "4.9", l: t.home.statsRating, star: true },
            { v: "24/7", l: t.home.statsSupport }
          ].map((s, i) => (
            <div key={i} className="text-center sm:text-start">
              <p className="flex items-center justify-center gap-1.5 text-2xl font-extrabold text-navy sm:justify-start sm:text-3xl">
                {s.v} {s.star && <Star size={18} className="fill-gold text-gold" />}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-soft">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {show("destinations") && (
        <section className="section-pad container-x">
          <SectionHead eyebrow={t.home.popularKicker} title={t.home.popularTitle} sub={t.home.popularSub}
            action={<ArrowLink to="/destinations">{t.common.viewAll}</ArrowLink>} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDest.map((d, i) => (
              <div key={d.id} className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
                <DestinationCard dest={d} tall={i === 0} />
              </div>
            ))}
          </div>
        </section>
      )}

      {show("tours") && (
        <section className="section-pad bg-white">
          <div className="container-x">
            <SectionHead eyebrow={t.home.featuredKicker} title={t.home.featuredTitle} sub={t.home.featuredSub}
              action={<ArrowLink to="/tours">{t.common.viewAll}</ArrowLink>} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredTours.map((tour) => <TourCard key={tour.id} tour={tour} />)}
            </div>
          </div>
        </section>
      )}

      {show("collections") && (
        <section className="section-pad container-x">
          <SectionHead eyebrow={t.home.collectionsKicker} title={t.home.collectionsTitle} sub={t.home.collectionsSub} align="center" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { cat: "adventure", title: t.home.adventureTitle, text: t.home.adventureText, image: "dest/krabi.webp", icon: Compass },
              { cat: "culture", title: t.home.culturalTitle, text: t.home.culturalText, image: "dest/chiang-mai.webp", icon: Sparkles },
              { cat: "luxury", title: t.home.luxuryTitle, text: t.home.luxuryText, image: "dest/phuket.webp", icon: Star },
              { cat: "food", title: t.home.foodTitle, text: t.home.foodText, image: "dest/bangkok.webp", icon: Leaf }
            ].map((c) => (
              <Link key={c.cat} to={`/tours?cat=${c.cat}`} className="group relative overflow-hidden rounded-3xl">
                <div className="aspect-[4/5]">
                  <img src={img(c.image)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy"><c.icon size={18} /></span>
                  <h3 className="text-lg font-bold">{c.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-white/65">{c.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-gold-2">
                    {t.home.discover} <ArrowUpRight size={13} className="rtl:-scale-x-100" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {show("packages") && (
        <section className="section-pad bg-white">
          <div className="container-x">
            <SectionHead eyebrow={t.home.packagesKicker} title={t.home.packagesTitle} sub={t.home.packagesSub}
              action={<ArrowLink to="/packages">{t.common.viewAll}</ArrowLink>} />
            <div className="grid gap-5 lg:grid-cols-1">
              {featuredPackages.map((p) => <PackageCard key={p.id} pkg={p} title={pick(packageTitleLoc(p), lang)} />)}
            </div>
          </div>
        </section>
      )}

      {show("hotels") && (
        <section className="section-pad container-x">
          <SectionHead eyebrow={t.home.hotelsKicker} title={t.home.hotelsTitle} sub={t.home.hotelsSub}
            action={<ArrowLink to="/hotels">{t.common.viewAll}</ArrowLink>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredHotels.map((h) => <HotelCard key={h.id} hotel={h} />)}
          </div>
        </section>
      )}

      {show("offers") && (
        <section className="container-x pb-4">
          <div className="relative overflow-hidden rounded-[32px] bg-navy">
            <img src={img("dest/phuket.webp")} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/20 rtl:bg-gradient-to-l" />
            <div className="relative grid gap-6 p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:p-16">
              <div>
                <p className="eyebrow text-gold-2">{t.home.offersKicker}</p>
                <h2 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl">{t.home.offersTitle}</h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/65">{t.home.offersSub}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link to="/packages/thailand-essence" className="btn-gold">{t.home.claimOffer} <ArrowRight size={15} className="rtl:rotate-180" /></Link>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/60">
                    <span className="h-2 w-2 rounded-full bg-gold pulse-dot" /> {t.home.offerEnds}
                  </span>
                </div>
              </div>
              <div className="flex justify-start lg:justify-end">
                <div className="rounded-3xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-2">{t.home.offerBadge.replace("{n}", "12")}</p>
                  <p className="mt-2 text-3xl font-extrabold text-white">{formatMoney(2890, currency, lang)}</p>
                  <p className="text-[11px] text-white/50">{t.common.perPerson}</p>
                  <div className="mt-3 flex justify-center"><Stars value={5} /></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {show("testimonials") && (
        <section className="section-pad container-x">
          <SectionHead eyebrow={t.home.testimonialsKicker} title={t.home.testimonialsTitle} align="center" />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonialReviews.map((r) => (
              <figure key={r.id} className="card flex flex-col p-6">
                <Quote size={26} className="text-gold/40 rtl:-scale-x-100" />
                <blockquote className="mt-3 flex-1 text-[15px] leading-7 text-navy/80">
                  “{(t.reviewQuotes as Record<string, string>)[r.quoteKey]}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-navy/8 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-navy" style={{ background: r.avatarColor }}>{r.name.charAt(0)}</span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-navy">{r.name}</p>
                    <p className="text-[11px] text-slate-soft">{r.country}</p>
                  </div>
                  <span className="ms-auto"><Rating value={r.rating} /></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {show("why") && (
        <section className="section-pad bg-navy">
          <div className="container-x">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <div>
                <p className="eyebrow text-gold-2">{t.home.whyKicker}</p>
                <h2 className="text-balance text-3xl leading-tight text-white sm:text-4xl">{t.home.whyTitle}</h2>
                <p className="mt-4 text-sm leading-7 text-white/60">{t.home.whyText}</p>
                <Link to="/about" className="btn-outline mt-6 border-white/25 bg-transparent text-white hover:bg-white hover:text-navy">{t.common.learnMore}</Link>
              </div>
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {[
                  { icon: MapPin, title: t.home.why1Title, text: t.home.why1Text },
                  { icon: BadgeCheck, title: t.home.why2Title, text: t.home.why2Text },
                  { icon: Users, title: t.home.why3Title, text: t.home.why3Text },
                  { icon: Headphones, title: t.home.why4Title, text: t.home.why4Text }
                ].map((f, i) => (
                  <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy"><f.icon size={18} /></span>
                    <h3 className="text-[15px] font-bold text-white">{f.title}</h3>
                    <p className="mt-1.5 text-xs leading-6 text-white/55">{f.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-16 sm:py-20">
        <div className="flex flex-col items-center justify-between gap-6 rounded-[32px] bg-gold p-8 text-center sm:p-10 lg:flex-row lg:text-start">
          <div>
            <h2 className="text-balance text-2xl font-extrabold text-navy sm:text-3xl">{t.home.readyTitle}</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-navy/70">{t.home.readyText}</p>
          </div>
          <Link to="/contact" className="btn-navy shrink-0">{t.home.planTrip} <ArrowRight size={16} className="rtl:rotate-180" /></Link>
        </div>
      </section>
    </div>
  );
}
