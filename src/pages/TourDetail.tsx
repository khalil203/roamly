import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  CalendarDays, Check, ChevronRight, Clock, Globe2, MapPin, ShieldCheck, Users,
  X, Share2, Star, Sparkles, Info, Images
} from "lucide-react";
import { useApp } from "../store/AppContext";
import { destinations } from "../data/destinations";
import { CATEGORY_META, tourMeetingPoint } from "../data/tours";
import { reviews as seedReviews } from "../data/misc";
import { EXTRAS, calcPrice } from "../lib/pricing";
import { addDays, iso } from "../data/helpers";
import { pick, Rating, Stars, Price, Breadcrumbs, SectionHead, EmptyState } from "../components/ui";
import { TourCard, WishButton } from "../components/cards";

export default function TourDetail() {
  const { slug } = useParams();
  const { t, lang, tours, reviews, currency, user, notify, coupons } = useApp();
  const navigate = useNavigate();

  const tour = tours.find((x) => x.slug === slug && x.published);
  const dest = tour ? destinations.find((d) => d.id === tour.destinationId) : undefined;
  const [date, setDate] = useState(iso(addDays(new Date(), 3)));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [extras, setExtras] = useState<string[]>([]);
  const [promo, setPromo] = useState("");
  const [promoPct, setPromoPct] = useState(0);
  const [tab, setTab] = useState<"overview" | "itinerary" | "reviews">("overview");

  const price = useMemo(() => {
    if (!tour) return null;
    return calcPrice({ itemType: "tour", unitPrice: tour.price, adults, children, extras, promoPercent: promoPct });
  }, [tour, adults, children, extras, promoPct]);

  const allReviews = useMemo(() => {
    if (!tour) return [];
    return [...reviews.filter((r) => r.tourId === tour.id), ...seedReviews.filter((r) => r.tourId === tour.id)];
  }, [reviews, tour]);

  const similar = useMemo(() => {
    if (!tour) return [];
    return tours.filter((x) => x.published && x.id !== tour.id && (x.category === tour.category || x.destinationId === tour.destinationId)).slice(0, 3);
  }, [tours, tour]);

  if (!tour || !dest || !price) {
    return (
      <div className="container-x py-24">
        <EmptyState title={t.tourPage.notFound} action={<Link to="/tours" className="btn-navy">{t.nav.tours}</Link>} />
      </div>
    );
  }

  const meta = CATEGORY_META[tour.category];
  const tomorrowPlus = iso(addDays(new Date(), 1));
  const heroImg = tour.gallery[0] || tour.image;
  const secondImg = tour.gallery[1] || heroImg;
  const thirdImg = tour.gallery[2] || heroImg;

  const applyPromo = () => {
    const c = coupons.find((x) => x.code.toUpperCase() === promo.trim().toUpperCase() && x.active);
    if (!c) { notify(t.checkout.promoInvalid, "error"); return; }
    if (c.minSpend && tour.price * adults + tour.price * 0.7 * children < c.minSpend) {
      notify(t.checkout.promoMin.replace("{price}", String(c.minSpend)), "error"); return;
    }
    setPromoPct(c.percent);
    notify(t.checkout.promoSuccess.replace("{n}", String(c.percent)), "success");
  };

  const book = () => {
    if (!user) {
      notify(t.auth.mustLogin, "info");
      navigate("/login", { state: { from: `/booking/${tour.slug}` } });
      return;
    }
    const params = new URLSearchParams({
      date, adults: String(adults), children: String(children), extras: extras.join(",")
    });
    if (promoPct) params.set("promo", promo.trim().toUpperCase());
    navigate(`/booking/${tour.slug}?${params.toString()}`);
  };

  const tabs = [
    { key: "overview" as const, label: t.tourPage.overview },
    { key: "itinerary" as const, label: t.tourPage.itinerary },
    { key: "reviews" as const, label: `${t.tourPage.reviewsTitle} (${allReviews.length || tour.reviews})` }
  ];

  return (
    <div>
      <section className="container-x pt-6">
        <Breadcrumbs items={[{ label: t.nav.home, to: "/" }, { label: t.nav.tours, to: "/tours" }, { label: pick(dest.name, lang), to: `/destinations/${dest.id}` }, { label: pick(tour.title, lang) }]} />
        <div className="mt-4 grid gap-2 sm:grid-cols-[2fr_1fr] sm:grid-rows-2">
          <div className="relative overflow-hidden rounded-3xl sm:row-span-2">
            <img src={heroImg} alt={pick(tour.title, lang)} className="h-full min-h-[280px] w-full object-cover sm:min-h-[460px]" />
            <div className="absolute start-4 top-4 flex gap-1.5">
              {tour.badge && <span className="badge-gold">{tour.badge === "bestseller" ? t.toursPage.badgeBestseller : tour.badge === "new" ? t.toursPage.badgeNew : t.toursPage.badgeOffer}</span>}
              <span className="badge bg-white/90 text-navy backdrop-blur">{pick(dest.name, lang)}</span>
            </div>
            <div className="absolute end-4 top-4"><WishButton id={tour.id} /></div>
          </div>
          <div className="hidden overflow-hidden rounded-3xl sm:block">
            <img src={secondImg} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="relative hidden overflow-hidden rounded-3xl sm:block">
            <img src={thirdImg} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-navy/45 text-sm font-bold text-white">
              <Images size={16} /> +{tour.gallery.length}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-8 sm:py-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-soft">
              <span className="inline-flex items-center gap-1"><MapPin size={13} className="text-gold-3" /> {pick(dest.country, lang)}</span>
              <span className="inline-flex items-center gap-1"><Star size={13} className="fill-gold text-gold" /> {tour.rating.toFixed(1)} ({tour.reviews} {t.common.reviews})</span>
              <span className="inline-flex items-center gap-1"><Users size={13} className="text-gold-3" /> {t.tourPage.capacityNote.replace("{n}", String(tour.capacity))}</span>
            </div>
            <h1 className="mt-3 text-balance text-3xl font-extrabold leading-tight text-navy sm:text-4xl">{pick(tour.title, lang)}</h1>
            <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-7 text-slate-soft">{pick(dest.tagline, lang)} {" "}{pick(meta.blurb, lang)}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-navy shadow-sm"><Clock size={13} className="text-gold-3" /> {tour.days} {t.common.days}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-navy shadow-sm"><Globe2 size={13} className="text-gold-3" /> {tour.languages.map((l) => (t.languages as Record<string, string>)[l]).join(" · ")}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-navy shadow-sm"><Users size={13} className="text-gold-3" /> {tour.groupType === "private" ? t.tourPage.privateGroup : t.tourPage.smallGroup}</span>
            </div>

            <div className="mt-8 flex gap-1 overflow-x-auto border-b border-navy/10 no-scrollbar">
              {tabs.map((x) => (
                <button key={x.key} type="button" onClick={() => setTab(x.key)}
                  className={`shrink-0 border-b-2 px-4 py-3 text-sm font-bold transition ${tab === x.key ? "border-gold text-navy" : "border-transparent text-slate-soft hover:text-navy"}`}>
                  {x.label}
                </button>
              ))}
            </div>

            {tab === "overview" && (
              <div className="mt-6 space-y-8">
                <p className="text-[15px] leading-8 text-slate-soft">
                  {t.tourPage.overviewText
                    .replace("{dest}", pick(dest.name, lang))
                    .replace("{category}", pick(meta.label, lang))
                    .replace("{days}", String(tour.days))}
                </p>

                <div>
                  <h2 className="mb-3 text-xl font-bold text-navy">{t.tourPage.highlights}</h2>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {meta.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 rounded-2xl bg-white p-3.5 text-sm text-navy/80">
                        <Check size={15} className="mt-0.5 shrink-0 text-emerald-600" /> {pick(h, lang)}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="card p-5">
                    <h3 className="mb-3 text-base font-bold text-emerald-700">{t.tourPage.includedTitle}</h3>
                    <ul className="space-y-2">
                      {meta.includes.map((x, i) => <li key={i} className="flex items-start gap-2 text-[13px] leading-5 text-slate-soft"><Check size={14} className="mt-0.5 shrink-0 text-emerald-600" /> {pick(x, lang)}</li>)}
                    </ul>
                  </div>
                  <div className="card p-5">
                    <h3 className="mb-3 text-base font-bold text-red-600">{t.tourPage.excludedTitle}</h3>
                    <ul className="space-y-2">
                      {meta.excludes.map((x, i) => <li key={i} className="flex items-start gap-2 text-[13px] leading-5 text-slate-soft"><X size={14} className="mt-0.5 shrink-0 text-red-400" /> {pick(x, lang)}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-navy/10 bg-white p-5">
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-navy"><MapPin size={15} className="text-gold-3" /> {t.tourPage.meeting}</h3>
                    <p className="text-[13px] leading-6 text-slate-soft">{tourMeetingPoint(tour, lang)}</p>
                  </div>
                  <div className="rounded-2xl border border-navy/10 bg-white p-5">
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-navy"><Info size={15} className="text-gold-3" /> {t.tourPage.important}</h3>
                    <p className="text-[13px] leading-6 text-slate-soft">{t.tourPage.importantText}</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-navy p-5 text-white">
                  <h3 className="mb-2 flex items-center gap-2 text-sm font-bold"><ShieldCheck size={16} className="text-gold" /> {t.tourPage.cancellation}</h3>
                  <p className="text-[13px] leading-6 text-white/65">{t.tourPage.cancellationText}</p>
                </div>
              </div>
            )}

            {tab === "itinerary" && (
              <div className="mt-6">
                <p className="mb-6 text-sm text-slate-soft">{t.tourPage.itineraryIntro}</p>
                <div className="space-y-4">
                  {Array.from({ length: tour.days }, (_, i) => {
                    const isFirst = i === 0;
                    const isLast = i === tour.days - 1;
                    return (
                      <div key={i} className="relative flex gap-4 ps-1">
                        <div className="flex flex-col items-center">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold">{i + 1}</span>
                          {!isLast && <span className="my-1 w-px flex-1 bg-navy/10" />}
                        </div>
                        <div className="pb-6">
                          <p className="text-[11px] font-bold uppercase tracking-wide text-gold-3">{t.tourPage.dayN.replace("{n}", String(i + 1))}</p>
                          <h3 className="mt-1 text-base font-bold text-navy">
                            {isFirst ? t.tourPage.day1Title : isLast ? t.tourPage.dayLastTitle : `${pick(dest.name, lang)} — ${pick(meta.label, lang)}`}
                          </h3>
                          <p className="mt-1.5 text-[13px] leading-6 text-slate-soft">
                            {isFirst ? t.tourPage.day1Text : isLast ? t.tourPage.dayLastText : t.tourPage.dayMidText}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {tab === "reviews" && (
              <div className="mt-6">
                <div className="mb-6 flex flex-wrap items-center gap-6 rounded-3xl bg-white p-6">
                  <div className="text-center">
                    <p className="text-4xl font-extrabold text-navy">{tour.rating.toFixed(1)}</p>
                    <Stars value={tour.rating} className="mt-1" />
                    <p className="mt-1 text-[11px] text-slate-soft">{t.tourPage.reviewsCount.replace("{n}", String(tour.reviews))}</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const pct = star === 5 ? 78 : star === 4 ? 16 : star === 3 ? 4 : 2;
                      return (
                        <div key={star} className="flex items-center gap-2 text-[11px] font-semibold text-slate-soft">
                          <span className="w-3">{star}</span><Star size={10} className="fill-gold text-gold" />
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist"><span className="block h-full rounded-full bg-gold" style={{ width: `${pct}%` }} /></span>
                          <span className="w-8 text-end">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="space-y-4">
                  {allReviews.length ? allReviews.slice(0, 6).map((r) => (
                    <div key={r.id} className="rounded-2xl border border-navy/8 bg-white p-5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-navy" style={{ background: r.avatarColor }}>{r.name.charAt(0)}</span>
                        <div>
                          <p className="text-sm font-bold text-navy">{r.name}</p>
                          <p className="text-[11px] text-slate-soft">{r.country} · {new Date(r.date).toLocaleDateString(lang === "ar" ? "ar-AE-u-nu-latn" : lang === "fr" ? "fr-FR" : "en-US", { month: "short", year: "numeric" })}</p>
                        </div>
                        <span className="ms-auto"><Stars value={r.rating} /></span>
                      </div>
                      <p className="mt-3 text-[13px] leading-6 text-slate-soft">“{r.text || (t.reviewQuotes as Record<string, string>)[r.quoteKey]}”</p>
                    </div>
                  )) : <EmptyState title={t.tourPage.noReviews} />}
                </div>
              </div>
            )}
          </div>

          <aside>
            <div className="sticky top-24 space-y-4">
              <div className="card p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.tourPage.startPrice}</p>
                    <Price usd={tour.price} className="text-2xl text-navy" />
                  </div>
                  <p className="text-[11px] font-semibold text-slate-soft">{t.common.perPerson}</p>
                </div>

                <div className="mt-4 grid gap-3">
                  <div>
                    <label className="label">{t.tourPage.selectDate}</label>
                    <div className="relative">
                      <CalendarDays size={15} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-gold-3" />
                      <input type="date" min={tomorrowPlus} value={date} onChange={(e) => setDate(e.target.value)} className="input ps-9" />
                    </div>
                  </div>
                  <div className="rounded-2xl border border-navy/10 p-3">
                    <div className="flex items-center justify-between py-1">
                      <span className="text-sm font-semibold text-navy">{t.common.adults}</span>
                      <div className="flex items-center gap-2.5">
                        <button type="button" onClick={() => setAdults(Math.max(1, adults - 1))} className="h-7 w-7 rounded-full border border-navy/15 text-navy">−</button>
                        <span className="w-4 text-center text-sm font-bold">{adults}</span>
                        <button type="button" onClick={() => setAdults(Math.min(10, adults + 1))} className="h-7 w-7 rounded-full border border-navy/15 text-navy">+</button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-sm font-semibold text-navy">{t.common.children}</span>
                      <div className="flex items-center gap-2.5">
                        <button type="button" onClick={() => setChildren(Math.max(0, children - 1))} className="h-7 w-7 rounded-full border border-navy/15 text-navy">−</button>
                        <span className="w-4 text-center text-sm font-bold">{children}</span>
                        <button type="button" onClick={() => setChildren(Math.min(8, children + 1))} className="h-7 w-7 rounded-full border border-navy/15 text-navy">+</button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="label">{t.tourPage.extras}</p>
                    <div className="space-y-1.5">
                      {EXTRAS.map((ex) => (
                        <label key={ex.key} className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-[12px] hover:bg-ivory">
                          <span className="flex items-center gap-2 font-semibold text-navy">
                            <input type="checkbox" checked={extras.includes(ex.key)} className="accent-gold"
                              onChange={(e) => setExtras(e.target.checked ? [...extras, ex.key] : extras.filter((k) => k !== ex.key))} />
                            {(t.extras as Record<string, string>)[ex.key]}
                          </span>
                          <span className="text-slate-soft">+{new Intl.NumberFormat(lang === "ar" ? "ar-AE-u-nu-latn" : lang === "fr" ? "fr-FR" : "en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(ex.price * (currency === "USD" ? 1 : currency === "AED" ? 3.6725 : currency === "SAR" ? 3.75 : currency === "EUR" ? 0.92 : 35.8))}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="label">{t.tourPage.promo}</label>
                    <div className="flex gap-2">
                      <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="ROAMLY10" className="input uppercase" />
                      <button type="button" onClick={applyPromo} className="btn-outline shrink-0 px-4">{t.tourPage.apply}</button>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-navy/8 pt-3 text-[12px] text-slate-soft">
                    <div className="flex justify-between"><span>{t.checkout.subtotal}</span><span className="font-semibold text-navy"><Price usd={price.subtotal - price.extrasTotal} /></span></div>
                    {price.extrasTotal > 0 && <div className="flex justify-between"><span>{t.tourPage.extras}</span><span className="font-semibold text-navy"><Price usd={price.extrasTotal} /></span></div>}
                    {price.discount > 0 && <div className="flex justify-between text-emerald-700"><span>{t.checkout.discount}</span><span className="font-semibold">−<Price usd={price.discount} /></span></div>}
                    <div className="flex justify-between"><span>{t.checkout.taxes}</span><span className="font-semibold text-navy"><Price usd={price.taxes + price.service} /></span></div>
                    <div className="flex items-baseline justify-between border-t border-navy/8 pt-2 text-sm font-bold text-navy"><span>{t.checkout.total}</span><Price usd={price.total} className="text-lg" /></div>
                  </div>

                  <button type="button" onClick={book} className="btn-gold w-full">{t.tourPage.book}</button>
                  <div className="flex items-center justify-center gap-3 text-[10px] font-semibold text-slate-soft">
                    <span className="inline-flex items-center gap-1"><ShieldCheck size={12} className="text-emerald-600" /> {t.tourPage.freeCancel}</span>
                    <span className="inline-flex items-center gap-1"><Sparkles size={12} className="text-gold-3" /> {t.tourPage.instant}</span>
                  </div>
                </div>
              </div>

              <div className="card flex items-center gap-3 p-4">
                <img src={heroImg} alt="" className="h-14 w-14 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-navy">{pick(tour.title, lang)}</p>
                  <Rating value={tour.rating} count={tour.reviews} />
                </div>
                <div className="flex gap-1">
                  <button type="button" className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-navy" aria-label="share"><Share2 size={14} /></button>
                  <WishButton id={tour.id} className="!bg-ivory" />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="section-pad bg-white">
          <div className="container-x">
            <SectionHead title={t.tourPage.similar} action={<Link to="/tours" className="link-arrow">{t.common.viewAll} <ChevronRight size={14} className="rtl:rotate-180" /></Link>} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((x) => <TourCard key={x.id} tour={x} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
