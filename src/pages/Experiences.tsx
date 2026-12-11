import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { useApp } from "../store/AppContext";
import { tours } from "../data/tours";
import { img } from "../data/helpers";
import { PageHero, EmptyState } from "../components/ui";
import { TourCard } from "../components/cards";

const CATS = [
  { id: "adventure", image: "dest/krabi.webp" },
  { id: "culture", image: "dest/kyoto.webp" },
  { id: "food", image: "dest/lyon.webp" },
  { id: "nature", image: "dest/chiang-mai.webp" },
  { id: "luxury", image: "dest/maldives.webp" },
  { id: "family", image: "dest/dubai.webp" },
  { id: "romantic", image: "dest/paris.webp" },
  { id: "heritage", image: "dest/istanbul.webp" },
  { id: "island", image: "dest/phuket.webp" },
  { id: "city", image: "dest/bangkok.webp" },
  { id: "desert", image: "dest/alula.webp" },
  { id: "water", image: "dest/nice.webp" }
];

export default function Experiences() {
  const { t } = useApp();
  const [cat, setCat] = useState<string>("all");
  const list = cat === "all" ? tours : tours.filter((x) => x.category === cat && x.published);

  return (
    <div>
      <PageHero eyebrow={t.experiencesPage.kicker} title={t.experiencesPage.title} sub={t.experiencesPage.subtitle}
        image={img("dest/istanbul.webp")} crumbs={[{ label: t.nav.home, to: "/" }, { label: t.nav.experiences }]} />

      <section className="container-x py-10 sm:py-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATS.map((c) => {
            const count = tours.filter((x) => x.category === c.id).length;
            const active = cat === c.id;
            return (
              <button key={c.id} type="button" onClick={() => setCat(active ? "all" : c.id)}
                className={`group relative overflow-hidden rounded-2xl text-start transition ${active ? "ring-2 ring-gold ring-offset-2" : ""}`}>
                <img src={img(c.image)} alt="" loading="lazy" className="h-32 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-navy/60 transition group-hover:bg-navy/45" />
                <div className="absolute inset-0 flex items-end justify-between p-4">
                  <div className="text-white">
                    <p className="text-[15px] font-bold">{(t.categories as Record<string, string>)[c.id]}</p>
                    <p className="text-[10px] font-semibold text-white/60">{t.experiencesPage.toursCount.replace("{n}", String(count))}</p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur group-hover:bg-gold group-hover:text-navy"><ArrowUpRight size={15} className="rtl:-scale-x-100" /></span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            <button type="button" onClick={() => setCat("all")} className={`chip ${cat === "all" ? "chip-active" : ""}`}>{t.experiencesPage.allExperiences}</button>
            {CATS.map((c) => (
              <button key={c.id} type="button" onClick={() => setCat(c.id)} className={`chip ${cat === c.id ? "chip-active" : ""}`}>
                {(t.categories as Record<string, string>)[c.id]}
              </button>
            ))}
          </div>
          <Link to="/tours" className="link-arrow"><Sparkles size={14} /> {t.nav.tours}</Link>
        </div>

        <div className="mt-6">
          {list.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.map((tour) => <TourCard key={tour.id} tour={tour} />)}
            </div>
          ) : (
            <EmptyState icon={<Compass size={24} />} title={t.experiencesPage.noResults} />
          )}
        </div>
      </section>
    </div>
  );
}
