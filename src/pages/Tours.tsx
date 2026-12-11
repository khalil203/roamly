import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, Search, ArrowUpDown } from "lucide-react";
import { useApp } from "../store/AppContext";
import { destinations } from "../data/destinations";
import { pick, PageHero, EmptyState } from "../components/ui";
import { TourCard } from "../components/cards";

const CATS = ["adventure", "culture", "food", "nature", "luxury", "family", "romantic", "heritage", "island", "city", "desert", "water"] as const;

export default function Tours() {
  const { t, lang, tours } = useApp();
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [q, setQ] = useState(params.get("q") || "");

  const dest = params.get("dest") || "";
  const cat = params.get("cat") || "";
  const budget = params.get("budget") || "";
  const duration = params.get("duration") || "";
  const rating = params.get("rating") || "";
  const group = params.get("group") || "";
  const language = params.get("language") || "";
  const sort = params.get("sort") || "recommended";

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const clearAll = () => { setParams(new URLSearchParams()); setQ(""); };

  const list = useMemo(() => {
    let out = tours.filter((x) => x.published);
    if (q) {
      const needle = q.toLowerCase();
      out = out.filter((x) => [x.title.en, x.title.ar, x.title.fr].some((s) => s.toLowerCase().includes(needle)) || x.destinationId.includes(needle));
    }
    if (dest) out = out.filter((x) => x.destinationId === dest);
    if (cat) out = out.filter((x) => x.category === cat);
    if (group) out = out.filter((x) => x.groupType === group);
    if (language) out = out.filter((x) => x.languages.includes(language));
    if (rating) out = out.filter((x) => x.rating >= Number(rating));
    if (budget === "low") out = out.filter((x) => x.price < 1000);
    if (budget === "mid") out = out.filter((x) => x.price >= 1000 && x.price <= 2000);
    if (budget === "high") out = out.filter((x) => x.price > 2000);
    if (duration === "short") out = out.filter((x) => x.days <= 3);
    if (duration === "medium") out = out.filter((x) => x.days >= 4 && x.days <= 6);
    if (duration === "long") out = out.filter((x) => x.days >= 7);
    const sorted = [...out];
    if (sort === "priceLow") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "priceHigh") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else if (sort === "popular") sorted.sort((a, b) => b.reviews - a.reviews);
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
    return sorted;
  }, [tours, q, dest, cat, group, language, rating, budget, duration, sort]);

  const activeCount = [dest, cat, budget, duration, rating, group, language].filter(Boolean).length + (q ? 1 : 0);

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <label className="label">{t.toursPage.destination}</label>
        <select className="input" value={dest} onChange={(e) => update("dest", e.target.value)}>
          <option value="">{t.toursPage.anyDestination}</option>
          {destinations.map((d) => <option key={d.id} value={d.id}>{pick(d.name, lang)}</option>)}
        </select>
      </div>
      <div>
        <label className="label">{t.toursPage.priceRange}</label>
        <div className="grid gap-1.5">
          {[["", t.toursPage.anyBudget], ["low", t.toursPage.under1000], ["mid", t.toursPage.mid], ["high", t.toursPage.over2000]].map(([v, label]) => (
            <button key={v} type="button" onClick={() => update("budget", v)}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-start text-[13px] font-semibold transition ${budget === v ? "bg-navy text-white" : "text-navy/70 hover:bg-ivory"}`}>
              <span className={`h-2 w-2 rounded-full ${budget === v ? "bg-gold" : "bg-navy/20"}`} /> {label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="label">{t.toursPage.duration}</label>
        <select className="input" value={duration} onChange={(e) => update("duration", e.target.value)}>
          <option value="">{t.toursPage.anyDuration}</option>
          <option value="short">{t.toursPage.short}</option>
          <option value="medium">{t.toursPage.medium}</option>
          <option value="long">{t.toursPage.long}</option>
        </select>
      </div>
      <div>
        <label className="label">{t.toursPage.ratingLabel}</label>
        <select className="input" value={rating} onChange={(e) => update("rating", e.target.value)}>
          <option value="">{t.toursPage.anyRating}</option>
          <option value="4.5">{t.toursPage.fourPlus}</option>
          <option value="4.8">{t.toursPage.fourSevenPlus}</option>
        </select>
      </div>
      <div>
        <label className="label">{t.toursPage.groupType}</label>
        <div className="flex gap-2">
          {[["", t.toursPage.anyGroup], ["group", t.toursPage.groupTour], ["private", t.toursPage.privateTour]].map(([v, label]) => (
            <button key={v} type="button" onClick={() => update("group", v)}
              className={`chip flex-1 justify-center ${group === v ? "chip-active" : ""}`}>{label}</button>
          ))}
        </div>
      </div>
      <div>
        <label className="label">{t.toursPage.language}</label>
        <select className="input" value={language} onChange={(e) => update("language", e.target.value)}>
          <option value="">{t.toursPage.anyLanguage}</option>
          {["en", "ar", "fr", "th", "ja", "de", "it", "tr"].map((c) => (
            <option key={c} value={c}>{(t.languages as Record<string, string>)[c]}</option>
          ))}
        </select>
      </div>
      {activeCount > 0 && (
        <button type="button" onClick={clearAll} className="flex w-full items-center justify-center gap-2 rounded-xl border border-navy/10 py-2.5 text-xs font-bold text-navy hover:bg-ivory">
          <X size={14} /> {t.toursPage.clearFilters}
        </button>
      )}
    </div>
  );

  return (
    <div>
      <PageHero eyebrow={t.toursPage.kicker} title={t.toursPage.title} sub={t.toursPage.subtitle}
        image={`${import.meta.env.BASE_URL}images/dest/chiang-mai.webp`}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: t.nav.tours }]}>
        <div className="mt-8 max-w-xl">
          <div className="flex items-center rounded-2xl bg-white p-1.5 shadow-soft">
            <Search size={17} className="ms-3 text-navy/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.toursPage.searchPlaceholder}
              className="w-full bg-transparent px-3 py-2 text-sm text-navy outline-none placeholder:text-navy/35" />
            {q && <button type="button" onClick={() => setQ("")} className="me-2 text-navy/40 hover:text-navy"><X size={16} /></button>}
          </div>
        </div>
      </PageHero>

      <div className="container-x py-10 sm:py-12">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => update("cat", "")}
            className={`chip ${!cat ? "chip-active" : ""}`}>{t.common.all}</button>
          {CATS.map((c) => (
            <button key={c} type="button" onClick={() => update("cat", cat === c ? "" : c)}
              className={`chip ${cat === c ? "chip-active" : ""}`}>{(t.categories as Record<string, string>)[c]}</button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold text-navy">{t.common.filters}</h2>
                {activeCount > 0 && <span className="badge-gold">{activeCount}</span>}
              </div>
              {filterPanel}
            </div>
          </aside>

          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setShowFilters(true)} className="btn-outline btn-sm lg:hidden">
                  <SlidersHorizontal size={14} /> {t.toursPage.showFilters}
                </button>
                <p className="text-sm font-semibold text-slate-soft">
                  <span className="text-navy">{list.length}</span> {list.length === 1 ? t.toursPage.resultsOne : t.toursPage.results.replace("{n}", String(list.length))}
                </p>
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-soft">
                <ArrowUpDown size={14} />
                <select value={sort} onChange={(e) => update("sort", e.target.value)}
                  className="cursor-pointer rounded-xl border border-navy/10 bg-white px-3 py-2 text-xs font-semibold text-navy outline-none">
                  <option value="recommended">{t.common.recommended}</option>
                  <option value="popular">{t.common.popular}</option>
                  <option value="priceLow">{t.common.priceLow}</option>
                  <option value="priceHigh">{t.common.priceHigh}</option>
                  <option value="rating">{t.common.rating}</option>
                </select>
              </label>
            </div>

            {list.length ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((tour) => <TourCard key={tour.id} tour={tour} />)}
              </div>
            ) : (
              <EmptyState icon={<Search size={24} />} title={t.toursPage.noResultsTitle} text={t.toursPage.noResultsText}
                action={<button type="button" onClick={clearAll} className="btn-navy btn-sm">{t.toursPage.clearFilters}</button>} />
            )}
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button aria-label="close" className="absolute inset-0 bg-navy/40" onClick={() => setShowFilters(false)} />
          <div className="absolute inset-y-0 start-0 w-[88%] max-w-sm overflow-y-auto bg-ivory p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy">{t.common.filters}</h2>
              <button type="button" onClick={() => setShowFilters(false)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy"><X size={18} /></button>
            </div>
            {filterPanel}
            <button type="button" onClick={() => setShowFilters(false)} className="btn-navy mt-6 w-full">{t.common.apply}</button>
          </div>
        </div>
      )}
    </div>
  );
}
