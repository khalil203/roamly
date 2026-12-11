import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";

const sections = ["hero", "destinations", "tours", "packages", "collections", "hotels", "offers", "testimonials", "why", "newsletter"] as const;

export default function Content() {
  const { t, settings, updateSettings } = useApp();
  const labels: Record<(typeof sections)[number], string> = {
    hero: t.admin.sectionHero, destinations: t.admin.sectionDestinations, tours: t.admin.sectionTours,
    packages: t.admin.sectionPackages, collections: t.admin.sectionCollections, hotels: t.admin.sectionHotels,
    offers: t.admin.sectionOffers, testimonials: t.admin.sectionTestimonials, why: t.admin.sectionWhy, newsletter: t.admin.sectionNewsletter
  };

  const toggle = (key: string) => {
    const hidden = settings.hiddenSections.includes(key)
      ? settings.hiddenSections.filter((s) => s !== key)
      : [...settings.hiddenSections, key];
    updateSettings({ ...settings, hiddenSections: hidden });
  };

  return (
    <div>
      <AdminHeader title={t.admin.contentTitle} sub={t.admin.contentSub} />
      <div className="grid gap-3 md:grid-cols-2">
        {sections.map((s) => {
          const visible = !settings.hiddenSections.includes(s);
          return (
            <div key={s} className="flex items-center justify-between rounded-2xl border border-navy/8 bg-white p-4">
              <div>
                <p className="text-sm font-bold text-navy">{labels[s]}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{visible ? t.admin.active : t.admin.inactive}</p>
              </div>
              <button type="button" role="switch" aria-checked={visible} onClick={() => toggle(s)}
                className={`relative h-6 w-11 rounded-full transition ${visible ? "bg-emerald-500" : "bg-navy/15"}`}>
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${visible ? "start-[22px]" : "start-0.5"}`} />
              </button>
            </div>
          );
        })}
      </div>
      <p className="mt-4 rounded-xl bg-gold/10 p-3 text-[11px] font-semibold text-gold-3">{t.admin.demoMode} · {t.admin.contentSub}</p>
    </div>
  );
}
