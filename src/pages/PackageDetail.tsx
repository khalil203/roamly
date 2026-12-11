import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CalendarDays, Check, MapPin, ShieldCheck, X } from "lucide-react";
import { useApp } from "../store/AppContext";
import { packages } from "../data/packages";
import { packageTitleLoc } from "../data/misc";
import { destinations } from "../data/destinations";
import { hotels } from "../data/hotels";
import { pick, Breadcrumbs, EmptyState, SectionHead, Price, Stars } from "../components/ui";
import { calcPrice } from "../lib/pricing";
import { addDays, iso } from "../data/helpers";
import { TourCard, HotelCard } from "../components/cards";

export default function PackageDetail() {
  const { slug } = useParams();
  const { t, lang, user, tours, notify } = useApp();
  const navigate = useNavigate();
  const pkg = packages.find((p) => p.slug === slug);
  const [date, setDate] = useState(iso(addDays(new Date(), 14)));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const price = useMemo(() => pkg ? calcPrice({ itemType: "package", unitPrice: pkg.price, adults, children, extras: [] }) : null, [pkg, adults, children]);

  if (!pkg || !price) {
    return <div className="container-x py-24"><EmptyState title={t.packagesPage.notFound} action={<Link to="/packages" className="btn-navy">{t.nav.packages}</Link>} /></div>;
  }

  const title = pick(packageTitleLoc(pkg), lang);
  const dests = destinations.filter((d) => pkg.destinationIds.includes(d.id));
  const pkgHotels = hotels.filter((h) => pkg.hotelIds.includes(h.id));
  const pkgTours = tours.filter((x) => pkg.tourIds.includes(x.id));

  const book = () => {
    if (!user) { notify(t.auth.mustLogin, "info"); navigate("/login", { state: { from: `/booking/${pkg.slug}` } }); return; }
    navigate(`/booking/${pkg.slug}?date=${date}&adults=${adults}&children=${children}`);
  };

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-navy">
        <img src={pkg.image} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/30" />
        <div className="container-x relative pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div className="[&_a]:text-white/60 [&_a:hover]:text-gold [&_span]:text-white/90 [&_span.text-navy]:text-white">
            <Breadcrumbs items={[{ label: t.nav.home, to: "/" }, { label: t.nav.packages, to: "/packages" }, { label: title }]} />
          </div>
          <div className="mt-16 max-w-3xl sm:mt-24">
            <div className="flex flex-wrap gap-2">
              <span className="badge-gold">{(t.themes as Record<string, string>)[pkg.theme]}</span>
              <span className="badge bg-white/15 text-white backdrop-blur">{t.packagesPage.duration.replace("{d}", String(pkg.days)).replace("{n}", String(pkg.nights))}</span>
            </div>
            <h1 className="mt-3 text-balance text-3xl font-extrabold text-white sm:text-5xl">{title}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/75">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-gold" /> {dests.map((d) => pick(d.name, lang)).join(" · ")}</span>
              <span className="inline-flex items-center gap-1.5"><Stars value={pkg.rating} /> {pkg.rating.toFixed(1)} ({pkg.reviews})</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              {[t.packagesPage.transfers, t.packagesPage.breakfast, t.packagesPage.support].map((x) => (
                <span key={x} className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70"><Check size={14} className="text-gold" /> {x}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_370px]">
          <div>
            <h2 className="text-xl font-bold text-navy">{t.packagesPage.itinerary}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-soft">{t.home.packagesSub}</p>
            <div className="mt-5 space-y-3">
              {Array.from({ length: pkg.days }, (_, i) => (
                <div key={i} className="flex gap-4 rounded-2xl border border-navy/8 bg-white p-4">
                  <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-gold">
                    <span className="text-[9px] font-bold uppercase">{t.tourPage.dayN.replace("{n}", "")}</span>
                    <span className="text-base font-extrabold leading-none">{i + 1}</span>
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy">
                      {i === 0 ? t.tourPage.day1Title : i === pkg.days - 1 ? t.tourPage.dayLastTitle : t.tourPage.dayMidTitle}
                    </h3>
                    <p className="mt-1 text-[13px] leading-6 text-slate-soft">
                      {i === 0 ? t.tourPage.day1Text : i === pkg.days - 1 ? t.tourPage.dayLastText : t.tourPage.dayMidText}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-emerald-50 p-5">
                <h3 className="mb-3 text-sm font-bold text-emerald-800">{t.packagesPage.included}</h3>
                <ul className="space-y-2 text-[13px] text-emerald-900/80">
                  {[t.packagesPage.transfers, t.packagesPage.breakfast, t.packagesPage.support, `${pkg.nights} ${t.common.nights}`, `${pkg.tourIds.length} ${t.packagesPage.tours}`].map((x) => (
                    <li key={x} className="flex items-start gap-2"><Check size={14} className="mt-0.5 shrink-0" /> {x}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-red-50 p-5">
                <h3 className="mb-3 text-sm font-bold text-red-700">{t.packagesPage.excluded}</h3>
                <ul className="space-y-2 text-[13px] text-red-900/70">
                  {t.packagesPage.notIncluded.split("، ").length > 1 ? t.packagesPage.notIncluded.split("، ") : t.packagesPage.notIncluded.split(", ").map((x) => (
                    <li key={x} className="flex items-start gap-2"><X size={14} className="mt-0.5 shrink-0" /> {x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside>
            <div className="sticky top-24 card p-5">
              <div className="flex items-baseline justify-between">
                <div><p className="text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.common.startingFrom}</p><Price usd={pkg.price} strike={pkg.oldPrice} className="text-2xl text-navy" /></div>
                <p className="text-[11px] font-semibold text-slate-soft">{t.common.perPerson}</p>
              </div>
              <div className="mt-4 grid gap-3">
                <div>
                  <label className="label">{t.checkout.stepDate}</label>
                  <div className="relative">
                    <CalendarDays size={15} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-gold-3" />
                    <input type="date" min={iso(addDays(new Date(), 1))} value={date} onChange={(e) => setDate(e.target.value)} className="input ps-9" />
                  </div>
                </div>
                <div className="rounded-2xl border border-navy/10 p-3">
                  <div className="flex items-center justify-between py-1"><span className="text-sm font-semibold text-navy">{t.common.adults}</span>
                    <span className="flex items-center gap-2.5"><button type="button" onClick={() => setAdults(Math.max(1, adults - 1))} className="h-7 w-7 rounded-full border border-navy/15">−</button>{adults}<button type="button" onClick={() => setAdults(adults + 1)} className="h-7 w-7 rounded-full border border-navy/15">+</button></span>
                  </div>
                  <div className="flex items-center justify-between py-1"><span className="text-sm font-semibold text-navy">{t.common.children}</span>
                    <span className="flex items-center gap-2.5"><button type="button" onClick={() => setChildren(Math.max(0, children - 1))} className="h-7 w-7 rounded-full border border-navy/15">−</button>{children}<button type="button" onClick={() => setChildren(children + 1)} className="h-7 w-7 rounded-full border border-navy/15">+</button></span>
                  </div>
                </div>
                <div className="space-y-1.5 border-t border-navy/8 pt-3 text-[12px] text-slate-soft">
                  <div className="flex justify-between"><span>{t.checkout.subtotal}</span><span className="font-semibold text-navy"><Price usd={price.subtotal} /></span></div>
                  <div className="flex justify-between"><span>{t.common.taxes}</span><span className="font-semibold text-navy"><Price usd={price.taxes + price.service} /></span></div>
                  <div className="flex items-baseline justify-between border-t border-navy/8 pt-2 text-sm font-bold text-navy"><span>{t.checkout.total}</span><Price usd={price.total} className="text-lg" /></div>
                </div>
                <button type="button" onClick={book} className="btn-gold w-full">{t.packagesPage.book}</button>
                <p className="flex items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-soft"><ShieldCheck size={12} className="text-emerald-600" /> {t.tourPage.freeCancel}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {pkgHotels.length > 0 && (
        <section className="section-pad bg-white">
          <div className="container-x">
            <SectionHead title={t.packagesPage.hotels} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{pkgHotels.map((h) => <HotelCard key={h.id} hotel={h} />)}</div>
          </div>
        </section>
      )}
      {pkgTours.length > 0 && (
        <section className="section-pad container-x">
          <SectionHead title={t.packagesPage.tours} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{pkgTours.map((x) => <TourCard key={x.id} tour={x} />)}</div>
        </section>
      )}
    </div>
  );
}
