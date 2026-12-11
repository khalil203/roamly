import { ExternalLink } from "lucide-react";
import { useApp } from "../store/AppContext";
import { PageHero } from "../components/ui";
import creditsData from "../data/credits.json";
import type { Credit } from "../types";

export default function Credits() {
  const { t } = useApp();
  const credits = (creditsData as Credit[]).filter((c) =>
    ["bangkok", "phuket", "krabi", "chiang-mai", "hero"].includes(c.slug)
  );
  return (
    <div>
      <PageHero eyebrow={t.footer.credits} title={t.legal.creditsTitle} sub={t.legal.creditsIntro}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: t.footer.credits }]} />
      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {credits.map((c, i) => (
            <a key={`${c.slug}-${i}`} href={c.page} target="_blank" rel="noreferrer"
              className="card group flex flex-col p-4 transition hover:-translate-y-0.5 hover:shadow-soft">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-navy">{c.slug}</p>
                <ExternalLink size={14} className="shrink-0 text-navy/30 group-hover:text-gold-3" />
              </div>
              <p className="mt-1 text-[11px] text-slate-soft">{t.legal.creditsArtist}: {c.artist || "—"}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-gold-3">{c.license}</p>
              <p className="mt-2 truncate text-[10px] text-slate-soft/70">{c.source}</p>
            </a>
          ))}
        </div>
        <p className="mt-8 rounded-2xl bg-white p-5 text-[12px] leading-6 text-slate-soft">{t.legal.creditsNote}</p>
      </section>
    </div>
  );
}
