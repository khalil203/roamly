import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Building2 } from "lucide-react";
import { useApp } from "../store/AppContext";
import { hotels } from "../data/hotels";
import { PageHero, EmptyState } from "../components/ui";
import { HotelCard } from "../components/cards";

const TYPES = ["luxury", "resort", "boutique", "budget", "beach", "family"] as const;

export default function Hotels() {
  const { t } = useApp();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState("");
  const type = params.get("type") || "";
  const stars = params.get("stars") || "";
  const sort = params.get("sort") || "recommended";
  const [show, setShow] = useState(false);

  const update = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    let out = hotels.filter((h) => {
      if (q && ![h.name.en, h.name.ar, h.name.fr].some((s) => s.toLowerCase().includes(q.toLowerCase()))) return false;
      if (type && h.type !== type) return false;
      if (stars && h.stars < Number(stars)) return false;
      return true;
    });
    out = [...out];
    if (sort === "priceLow") out.sort((a, b) => a.price - b.price);
    else if (sort === "priceHigh") out.sort((a, b) => b.price - a.price);
    else if (sort === "rating") out.sort((a, b) => b.guestRating - a.guestRating);
    else out.sort((a, b) => Number(b.featured) - Number(a.featured) || b.guestRating - a.guestRating);
    return out;
  }, [q, type, stars, sort]);

  return (
    <div>
      <PageHero eyebrow={t.hotelsPage.kicker} title={t.hotelsPage.title} sub={t.hotelsPage.subtitle}
        image={`${import.meta.env.BASE_URL}images/hotels/soneva-jani.webp`}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: t.nav.hotels }]}>
        <div className="mt-8 max-w-xl">
          <div className="flex items-center rounded-2xl bg-white p-1.5 shadow-soft">
            <Search size={17} className="ms-3 text-navy/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.hotelsPage.searchPlaceholder}
              className="w-full bg-transparent px-3 py-2 text-sm text-navy outline-none placeholder:text-navy/35" />
          </div>
        </div>
      </PageHero>

      <div className="container-x py-10 sm:py-12">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-navy/8 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button type="button" onClick={() => update("type", "")} className={`chip ${!type ? "chip-active" : ""}`}>{t.common.all}</button>
            {TYPES.map((x) => (
              <button key={x} type="button" onClick={() => update("type", type === x ? "" : x)} className={`chip ${type === x ? "chip-active" : ""}`}>
                {(t.hotelTypes as Record<string, string>)[x]}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setShow(!show)} className="btn-outline btn-sm"><SlidersHorizontal size={14} /> {t.common.filters}</button>
            <select value={sort} onChange={(e) => update("sort", e.target.value)} className="input !w-auto !py-2 text-xs">
              <option value="recommended">{t.common.recommended}</option>
              <option value="priceLow">{t.common.priceLow}</option>
              <option value="priceHigh">{t.common.priceHigh}</option>
              <option value="rating">{t.common.rating}</option>
            </select>
          </div>
        </div>

        {show && (
          <div className="mb-6 flex flex-wrap gap-2 rounded-2xl bg-white p-4">
            <span className="text-xs font-bold text-slate-soft">{t.hotelsPage.stars}:</span>
            {[5, 4, 3].map((s) => (
              <button key={s} type="button" onClick={() => update("stars", stars === String(s) ? "" : String(s))}
                className={`chip ${stars === String(s) ? "chip-active" : ""}`}>{s}★</button>
            ))}
          </div>
        )}

        <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-soft">
          <Building2 size={15} className="text-gold-3" /> {list.length} {t.common.results}
        </p>

        {list.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((h) => <HotelCard key={h.id} hotel={h} />)}
          </div>
        ) : (
          <EmptyState icon={<Building2 size={24} />} title={t.hotelsPage.noResults}
            action={<button type="button" className="btn-navy btn-sm" onClick={() => { setQ(""); setParams(new URLSearchParams()); }}>{t.common.clear}</button>} />
        )}

        <div className="mt-10 rounded-3xl bg-navy p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold text-white">{t.contactPage.formTitle}</h3>
              <p className="mt-1 text-sm text-white/60">{t.contactPage.subtitle}</p>
            </div>
            <Link to="/contact" className="btn-gold shrink-0">{t.nav.contact}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
