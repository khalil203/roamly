import { Link, useParams } from "react-router-dom";
import { Check, Clock, MapPin, ArrowRight, Star } from "lucide-react";
import { useApp } from "../store/AppContext";
import { destinations } from "../data/destinations";
import { hotels } from "../data/hotels";
import { pick, Breadcrumbs, SectionHead, EmptyState, Stars, Price } from "../components/ui";
import { DestinationCard, HotelCard, TourCard } from "../components/cards";

export default function DestinationDetail() {
  const { id } = useParams();
  const { t, lang, tours: allTours } = useApp();
  const dest = destinations.find((d) => d.id === id);
  if (!dest) {
    return <div className="container-x py-24"><EmptyState title={t.common.noResults} action={<Link to="/destinations" className="btn-navy">{t.nav.destinations}</Link>} /></div>;
  }
  const dTours = allTours.filter((x) => x.published && x.destinationId === dest.id);
  const dHotels = hotels.filter((x) => x.destinationId === dest.id);
  const nearby = destinations.filter((d) => d.id !== dest.id && d.region === dest.region).slice(0, 3);

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-navy">
        <img src={dest.image} alt={pick(dest.name, lang)} className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/30" />
        <div className="container-x relative pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div className="[&_a]:text-white/60 [&_a:hover]:text-gold [&_span]:text-white/90 [&_span.text-navy]:text-white">
            <Breadcrumbs items={[{ label: t.nav.home, to: "/" }, { label: t.nav.destinations, to: "/destinations" }, { label: pick(dest.name, lang) }]} />
          </div>
          <div className="mt-16 max-w-2xl sm:mt-24">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-2"><MapPin size={13} /> {pick(dest.country, lang)}</p>
            <h1 className="mt-2 text-4xl font-extrabold text-white sm:text-6xl">{pick(dest.name, lang)}</h1>
            <p className="mt-3 text-lg text-white/75">{pick(dest.tagline, lang)}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-white/70">
              <span className="inline-flex items-center gap-1.5"><Star size={14} className="fill-gold text-gold" /> {dest.rating.toFixed(1)}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-gold" /> {pick(dest.bestTime, lang)}</span>
              <span className="inline-flex items-center gap-1.5">{t.common.startingFrom} <Price usd={dest.priceFrom} className="text-white" /></span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="eyebrow">{t.destinationsPage.kicker}</p>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">{t.destinationsPage.viewDest.replace("{dest}", pick(dest.name, lang))}</h2>
            <p className="mt-4 text-[15px] leading-8 text-slate-soft">{pick(dest.description, lang)}</p>

            <div className="mt-8">
              <h3 className="mb-3 text-lg font-bold text-navy">{t.destinationsPage.attractions}</h3>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {dest.attractions.map((a, i) => (
                  <div key={i} className="flex items-center gap-2.5 rounded-2xl bg-white p-3.5 text-sm font-semibold text-navy/80">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/15 text-[11px] font-bold text-gold-3">{i + 1}</span>
                    {pick(a, lang)}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <h3 className="mb-3 text-lg font-bold text-navy">{t.destinationsPage.activities}</h3>
              <div className="flex flex-wrap gap-2">
                {dest.activities.map((a) => (
                  <span key={a} className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-xs font-semibold text-navy/75">
                    <Check size={12} className="text-gold-3" /> {(t.activities as Record<string, string>)[a] || a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside>
            <div className="card sticky top-24 p-6">
              <h3 className="text-lg font-bold text-navy">{t.destinationsPage.bestTime}</h3>
              <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-gold-3"><Clock size={15} /> {pick(dest.bestTime, lang)}</p>
              <div className="mt-4 space-y-2 border-t border-navy/8 pt-4 text-sm text-slate-soft">
                <p className="flex items-center justify-between"><span>{t.destinationsPage.toursIn.replace("{dest}", "")}</span><span className="font-bold text-navy">{dTours.length}</span></p>
                <p className="flex items-center justify-between"><span>{t.destinationsPage.hotelsIn.replace("{dest}", "")}</span><span className="font-bold text-navy">{dHotels.length}</span></p>
                <p className="flex items-center justify-between"><span>{t.destinationsPage.avgPrice}</span><span className="font-bold text-navy"><Price usd={dest.priceFrom} /></span></p>
              </div>
              <div className="mt-3 flex gap-1"><Stars value={dest.rating} /><span className="text-xs font-bold text-navy">{dest.rating.toFixed(1)}</span></div>
              <Link to={`/tours?dest=${dest.id}`} className="btn-gold mt-5 w-full">{t.destinationsPage.toursIn.replace("{dest}", pick(dest.name, lang))}</Link>
              <Link to="/contact" className="btn-outline mt-2 w-full">{t.home.planTrip}</Link>
            </div>
          </aside>
        </div>
      </section>

      {dTours.length > 0 && (
        <section className="section-pad bg-white">
          <div className="container-x">
            <SectionHead title={t.destinationsPage.toursIn.replace("{dest}", pick(dest.name, lang))}
              action={<Link to={`/tours?dest=${dest.id}`} className="link-arrow">{t.common.viewAll} <ArrowRight size={14} className="rtl:rotate-180" /></Link>} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {dTours.slice(0, 3).map((x) => <TourCard key={x.id} tour={x} />)}
            </div>
          </div>
        </section>
      )}

      {dHotels.length > 0 && (
        <section className="section-pad container-x">
          <SectionHead title={t.destinationsPage.hotelsIn.replace("{dest}", pick(dest.name, lang))} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dHotels.slice(0, 3).map((h) => <HotelCard key={h.id} hotel={h} />)}
          </div>
        </section>
      )}

      <section className="section-pad bg-white">
        <div className="container-x">
          <SectionHead title={t.home.popularTitle} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((d) => <DestinationCard key={d.id} dest={d} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
