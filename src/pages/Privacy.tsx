import { useApp } from "../store/AppContext";
import { PageHero } from "../components/ui";

export default function Privacy() {
  const { t } = useApp();
  return (
    <div>
      <PageHero title={t.legal.privacyTitle} crumbs={[{ label: t.nav.home, to: "/" }, { label: t.footer.privacy }]} />
      <section className="container-x py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-wide text-gold-3">{t.legal.privacyUpdated}</p>
          <p className="mt-4 text-[15px] leading-8 text-slate-soft">{t.legal.privacyIntro}</p>
          <div className="prose-legal mt-6">
            {t.legal.privacySections.map((s, i) => (
              <div key={i}>
                <h2>{s.title}</h2>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
