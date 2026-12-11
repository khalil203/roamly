import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import { destinations } from "../../data/destinations";
import { pick, Price } from "../../components/ui";
import { img } from "../../data/helpers";
import type { Tour, TourCategory } from "../../types";

const CATS: TourCategory[] = ["adventure", "culture", "food", "nature", "luxury", "family", "romantic", "heritage", "island", "city", "desert", "water"];

function blankTour(): Tour {
  return {
    id: `tour-${Date.now()}`, slug: "", title: { en: "", ar: "", fr: "" }, destinationId: "bangkok",
    category: "culture", image: img("dest/bangkok.webp"), gallery: [img("dest/bangkok.webp")], days: 3, price: 500,
    rating: 4.8, reviews: 0, capacity: 14, groupType: "group", languages: ["en", "ar", "fr"], published: false,
    createdAt: new Date().toISOString()
  };
}

export default function ToursAdmin() {
  const { t, lang, tours, saveTour, removeTour, notify } = useApp();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [editing, setEditing] = useState<Tour | null>(null);
  const [isNew, setIsNew] = useState(false);

  const list = useMemo(() => tours.filter((x) => {
    if (cat && x.category !== cat) return false;
    if (q && !`${x.title.en} ${x.title.ar} ${x.title.fr} ${x.slug}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [tours, q, cat]);

  const openNew = () => { setEditing(blankTour()); setIsNew(true); };
  const openEdit = (tour: Tour) => { setEditing({ ...tour, title: { ...tour.title } }); setIsNew(false); };

  const save = () => {
    if (!editing) return;
    const title = editing.title.en.trim() || editing.title.ar.trim() || "Untitled";
    const tour: Tour = {
      ...editing,
      slug: editing.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + `-${Math.floor(Math.random() * 90 + 10)}`,
      title: {
        en: editing.title.en || title,
        ar: editing.title.ar || editing.title.en || title,
        fr: editing.title.fr || editing.title.en || title
      },
      image: editing.image,
      gallery: editing.gallery.length ? editing.gallery : [editing.image]
    };
    saveTour(tour);
    notify(isNew ? t.admin.created : t.admin.updated);
    setEditing(null);
  };

  const setField = <K extends keyof Tour>(key: K, value: Tour[K]) => setEditing((e) => e ? { ...e, [key]: value } : e);

  return (
    <div>
      <AdminHeader title={t.admin.tours} sub={`${tours.length} ${t.common.results}`}
        action={<button type="button" onClick={openNew} className="btn-gold btn-sm"><Plus size={14} /> {t.admin.addNew}</button>} />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="flex flex-1 items-center rounded-xl border border-navy/10 bg-white px-3">
          <Search size={15} className="text-navy/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.admin.search} className="w-full bg-transparent px-2 py-2.5 text-sm outline-none" />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-sm font-semibold text-navy outline-none">
          <option value="">{t.common.all}</option>
          {CATS.map((c) => <option key={c} value={c}>{(t.categories as Record<string, string>)[c]}</option>)}
        </select>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {list.map((tour) => (
          <div key={tour.id} className="overflow-hidden rounded-2xl border border-navy/8 bg-white">
            <div className="relative h-32">
              <img src={tour.image} alt="" className="h-full w-full object-cover" />
              <span className={`absolute start-2 top-2 ${tour.published ? "badge-green" : "badge-grey"}`}>{tour.published ? t.admin.published : t.admin.draft}</span>
              {tour.badge && <span className="badge-gold absolute end-2 top-2">{tour.badge}</span>}
            </div>
            <div className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-wide text-gold-3">{(t.categories as Record<string, string>)[tour.category]} · {tour.days} {t.common.days}</p>
              <h3 className="mt-1 line-clamp-1 text-sm font-bold text-navy">{pick(tour.title, lang)}</h3>
              <div className="mt-2 flex items-center justify-between">
                <Price usd={tour.price} className="text-sm text-navy" />
                <span className="text-[11px] text-slate-soft">★ {tour.rating.toFixed(1)}</span>
              </div>
              <div className="mt-3 flex items-center gap-1.5 border-t border-navy/8 pt-3">
                <button type="button" onClick={() => { saveTour({ ...tour, published: !tour.published }); notify(t.admin.updated); }}
                  className={`rounded-lg px-2 py-1 text-[10px] font-bold ${tour.published ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>
                  {tour.published ? t.admin.unpublish : t.admin.publish}
                </button>
                <Link to={`/tours/${tour.slug}`} className="flex h-7 w-7 items-center justify-center rounded-lg bg-ivory text-navy"><Eye size={13} /></Link>
                <button type="button" onClick={() => openEdit(tour)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-ivory text-navy"><Pencil size={13} /></button>
                <button type="button" onClick={() => { if (window.confirm(t.admin.confirmDelete)) { removeTour(tour.id); notify(t.admin.deleted, "info"); } }}
                  className="ms-auto flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-600"><Trash2 size={13} /></button>
              </div>
            </div>
          </div>
        ))}
        {!list.length && <p className="col-span-full rounded-2xl bg-white p-10 text-center text-sm text-slate-soft">{t.admin.noResults}</p>}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/50 p-0 sm:items-center sm:p-6">
          <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy">{isNew ? t.admin.addNew : t.admin.edit} · {t.admin.tours}</h2>
              <button type="button" onClick={() => setEditing(null)} className="text-navy/40 hover:text-navy"><X size={20} /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className="label">{t.admin.titleEn}</label><input value={editing.title.en} onChange={(e) => setField("title", { ...editing.title, en: e.target.value })} className="input" /></div>
              <div><label className="label">{t.admin.titleAr}</label><input dir="rtl" value={editing.title.ar} onChange={(e) => setField("title", { ...editing.title, ar: e.target.value })} className="input" /></div>
              <div><label className="label">{t.admin.titleFr}</label><input dir="ltr" value={editing.title.fr} onChange={(e) => setField("title", { ...editing.title, fr: e.target.value })} className="input" /></div>
              <div><label className="label">{t.admin.destination}</label>
                <select value={editing.destinationId} onChange={(e) => { const d = destinations.find((x) => x.id === e.target.value)!; setEditing({ ...editing, destinationId: d.id, image: d.image, gallery: [d.image, ...editing.gallery.slice(1)] }); }} className="input">
                  {destinations.map((d) => <option key={d.id} value={d.id}>{pick(d.name, "en")}</option>)}
                </select>
              </div>
              <div><label className="label">{t.admin.category}</label>
                <select value={editing.category} onChange={(e) => setField("category", e.target.value as TourCategory)} className="input">
                  {CATS.map((c) => <option key={c} value={c}>{(t.categories as Record<string, string>)[c]}</option>)}
                </select>
              </div>
              <div><label className="label">{t.admin.price}</label><input type="number" min={0} value={editing.price} onChange={(e) => setField("price", Number(e.target.value))} className="input" /></div>
              <div><label className="label">{t.admin.durationDays}</label><input type="number" min={1} value={editing.days} onChange={(e) => setField("days", Number(e.target.value))} className="input" /></div>
              <div><label className="label">{t.admin.capacity}</label><input type="number" min={1} value={editing.capacity} onChange={(e) => setField("capacity", Number(e.target.value))} className="input" /></div>
              <div><label className="label">{t.admin.badge}</label>
                <select value={editing.badge || ""} onChange={(e) => setField("badge", (e.target.value || undefined) as Tour["badge"])} className="input">
                  <option value="">{t.admin.none}</option>
                  <option value="bestseller">{t.toursPage.badgeBestseller}</option>
                  <option value="new">{t.toursPage.badgeNew}</option>
                  <option value="offer">{t.toursPage.badgeOffer}</option>
                </select>
              </div>
              <div><label className="label">{t.toursPage.groupType}</label>
                <select value={editing.groupType} onChange={(e) => setField("groupType", e.target.value as Tour["groupType"])} className="input">
                  <option value="group">{t.toursPage.groupTour}</option>
                  <option value="private">{t.toursPage.privateTour}</option>
                </select>
              </div>
              <div><label className="label">{t.admin.status}</label>
                <select value={editing.published ? "1" : "0"} onChange={(e) => setField("published", e.target.value === "1")} className="input">
                  <option value="1">{t.admin.published}</option>
                  <option value="0">{t.admin.draft}</option>
                </select>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2 border-t border-navy/8 pt-4">
              <button type="button" onClick={() => setEditing(null)} className="btn-ghost btn-sm">{t.common.cancel}</button>
              <button type="button" onClick={save} className="btn-gold btn-sm">{t.common.save}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
