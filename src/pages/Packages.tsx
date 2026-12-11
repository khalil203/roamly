import { useMemo, useState } from "react";
import { CalendarDays, MapPin, Package as PackageIcon, Sparkles } from "lucide-react";
import { useApp } from "../store/AppContext";
import { packages } from "../data/packages";
import { packageTitleLoc } from "../data/misc";
import { pick, PageHero, EmptyState } from "../components/ui";
import { PackageCard } from "../components/cards";

const THEMES = ["essence", "luxury", "romance", "adventure", "culture", "honeymoon", "desert", "heritage"] as const;

export default function Packages() {
  const { t, lang } = useApp();
  const [theme, setTheme] = useState("");
  const list = useMemo(() => packages.filter((p) => !theme || p.theme === theme), [theme]);

  return (
    <div>
      <PageHero eyebrow={t.packagesPage.kicker} title={t.packagesPage.title} sub={t.packagesPage.subtitle}
        image={`${import.meta.env.BASE_URL}images/dest/maldives.webp`}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: t.nav.packages }]}>
        <div className="mt-7 flex flex-wrap gap-4 text-xs font-semibold text-white/75">
          <span className="inline-flex items-center gap-2"><Sparkles size={15} className="text-gold" /> {t.packagesPage.transfers}</span>
          <span className="inline-flex items-center gap-2"><CalendarDays size={15} className="text-gold" /> {t.packagesPage.breakfast}</span>
          <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-gold" /> {t.packagesPage.support}</span>
        </div>
      </PageHero>

      <div className="container-x py-10 sm:py-12">
        <div className="mb-8 flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setTheme("")} className={`chip ${!theme ? "chip-active" : ""}`}>{t.common.all}</button>
          {THEMES.map((x) => (
            <button key={x} type="button" onClick={() => setTheme(theme === x ? "" : x)} className={`chip ${theme === x ? "chip-active" : ""}`}>
              {(t.themes as Record<string, string>)[x]}
            </button>
          ))}
        </div>

        {list.length ? (
          <div className="grid gap-5 lg:grid-cols-1">
            {list.map((p) => <PackageCard key={p.id} pkg={p} title={pick(packageTitleLoc(p), lang)} />)}
          </div>
        ) : (
          <EmptyState icon={<PackageIcon size={24} />} title={t.common.noResults}
            action={<button type="button" onClick={() => setTheme("")} className="btn-navy btn-sm">{t.common.clear}</button>} />
        )}
      </div>
    </div>
  );
}
