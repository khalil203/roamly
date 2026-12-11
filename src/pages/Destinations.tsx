import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Compass } from "lucide-react";
import { useApp } from "../store/AppContext";
import { destinations } from "../data/destinations";
import { pick, PageHero, EmptyState } from "../components/ui";
import { DestinationCard } from "../components/cards";

const REGIONS = ["asia", "europe", "middle-east", "africa", "indian-ocean"] as const;
const STYLES = ["culture", "beach", "luxury", "adventure", "family", "romantic", "food", "nature", "city", "heritage"] as const;

export default function Destinations() {
  const { t, lang } = useApp();
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("");
  const [style, setStyle] = useState("");
  const [budget, setBudget] = useState("");

  const list = useMemo(() => {
    return destinations.filter((d) => {
      if (q && ![d.name.en, d.name.ar, d.name.fr, d.country.en].some((s) => s.toLowerCase().includes(q.toLowerCase()))) return false;
      if (region && d.region !== region) return false;
      if (style && !d.style.includes(style)) return false;
      if (budget === "low" && d.priceFrom >= 800) return false;
      if (budget === "mid" && (d.priceFrom < 800 || d.priceFrom > 1200)) return false;
      if (budget === "high" && d.priceFrom <= 1200) return false;
      return true;
    });
  }, [q, region, style, budget]);

  return (
    <div>
      <PageHero eyebrow={t.destinationsPage.kicker} title={t.destinationsPage.title} sub={t.destinationsPage.subtitle}
        image={`${import.meta.env.BASE_URL}images/dest/amalfi.webp`}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: t.nav.destinations }]}>
        <div className="mt-8 max-w-xl">
          <div className="flex items-center rounded-2xl bg-white p-1.5 shadow-soft">
            <Search size={17} className="ms-3 text-navy/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.destinationsPage.searchPlaceholder}
              className="w-full bg-transparent px-3 py-2 text-sm text-navy outline-none placeholder:text-navy/35" />
          </div>
        </div>
      </PageHero>

      <div className="container-x py-10 sm:py-12">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-navy/8 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button type="button" onClick={() => setRegion("")} className={`chip ${!region ? "chip-active" : ""}`}>{t.destinationsPage.anyRegion}</button>
            {REGIONS.map((r) => (
              <button key={r} type="button" onClick={() => setRegion(region === r ? "" : r)} className={`chip ${region === r ? "chip-active" : ""}`}>
                {(t.regions as Record<string, string>)[r]}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <select value={style} onChange={(e) => setStyle(e.target.value)} className="input !py-2 text-xs">
              <option value="">{t.destinationsPage.anyStyle}</option>
              {STYLES.map((s) => <option key={s} value={s}>{(t.styles as Record<string, string>)[s]}</option>)}
            </select>
            <select value={budget} onChange={(e) => setBudget(e.target.value)} className="input !py-2 text-xs">
              <option value="">{t.destinationsPage.anyBudget}</option>
              <option value="low">{t.toursPage.under1000}</option>
              <option value="mid">{t.toursPage.mid}</option>
              <option value="high">{t.toursPage.over2000}</option>
            </select>
          </div>
        </div>

        <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-soft">
          <MapPin size={15} className="text-gold-3" /> {t.destinationsPage.destinations.replace("{n}", String(list.length))}
        </p>

        {list.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((d) => <DestinationCard key={d.id} dest={d} />)}
          </div>
        ) : (
          <EmptyState icon={<Compass size={24} />} title={t.common.noResults} text={t.destinationsPage.noResults}
            action={<button type="button" className="btn-navy btn-sm" onClick={() => { setQ(""); setRegion(""); setStyle(""); setBudget(""); }}>{t.common.clear}</button>} />
        )}
      </div>

      <section className="bg-navy py-14 sm:py-16">
        <div className="container-x">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy"><Compass size={18} /></span>
            <div>
              <h2 className="text-xl font-bold text-white">{t.destinationsPage.mapTitle}</h2>
              <p className="text-xs text-white/50">{t.destinationsPage.mapHint}</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b213a]">
            <div className="absolute inset-0 bg-grain opacity-20" />
            <div className="relative h-[260px] sm:h-[340px]">
              {destinations.map((d) => {
                const x = ((d.coords[1] + 180) / 360) * 100;
                const y = ((90 - d.coords[0]) / 180) * 100;
                return (
                  <Link key={d.id} to={`/destinations/${d.id}`} title={pick(d.name, lang)}
                    className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                    <span className="block h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_0_4px_rgba(232,174,69,0.2)] transition group-hover:scale-150" />
                    <span className="pointer-events-none absolute start-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-md bg-white px-2 py-1 text-[10px] font-bold text-navy opacity-0 transition group-hover:opacity-100">
                      {pick(d.name, lang)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
