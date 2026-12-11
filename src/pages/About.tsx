import { Link } from "react-router-dom";
import { ArrowRight, Compass, Heart, Leaf, MapPin, Sparkles, Users } from "lucide-react";
import { useApp } from "../store/AppContext";
import { img } from "../data/helpers";
import { PageHero, SectionHead } from "../components/ui";

export default function About() {
  const { t } = useApp();
  const values = [
    { icon: Heart, title: t.aboutPage.value1, text: t.aboutPage.value1Text },
    { icon: MapPin, title: t.aboutPage.value2, text: t.aboutPage.value2Text },
    { icon: Compass, title: t.aboutPage.value3, text: t.aboutPage.value3Text },
    { icon: Leaf, title: t.aboutPage.value4, text: t.aboutPage.value4Text }
  ];

  return (
    <div>
      <PageHero eyebrow={t.aboutPage.kicker} title={t.aboutPage.title} sub={t.aboutPage.subtitle}
        image={img("dest/krabi.webp")} crumbs={[{ label: t.nav.home, to: "/" }, { label: t.nav.about }]} />

      <section className="container-x py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <img src={img("dest/chiang-mai.webp")} alt="" className="aspect-[4/3] w-full rounded-3xl object-cover" />
            <div className="absolute -bottom-5 end-5 rounded-2xl bg-gold px-5 py-4 shadow-soft">
              <p className="text-2xl font-extrabold text-navy">2019</p>
              <p className="text-[10px] font-bold uppercase tracking-wide text-navy/60">{t.aboutPage.storyTitle}</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">{t.aboutPage.kicker}</p>
            <h2 className="text-balance text-2xl font-bold leading-tight text-navy sm:text-3xl">{t.aboutPage.storyTitle}</h2>
            <p className="mt-4 text-[15px] leading-8 text-slate-soft">{t.aboutPage.p1}</p>
            <p className="mt-3 text-[15px] leading-8 text-slate-soft">{t.aboutPage.p2}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/tours" className="btn-navy">{t.nav.tours} <ArrowRight size={15} className="rtl:rotate-180" /></Link>
              <Link to="/contact" className="btn-outline">{t.nav.contact}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x">
          <SectionHead title={t.aboutPage.statsTitle} align="center" />
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              { v: "12,400+", l: t.aboutPage.statTravellers },
              { v: "42", l: t.aboutPage.statGuides },
              { v: "4", l: t.aboutPage.statDestinations },
              { v: "94%", l: t.aboutPage.statRepeat }
            ].map((s) => (
              <div key={s.l} className="rounded-3xl bg-ivory p-6 text-center">
                <p className="text-3xl font-extrabold text-navy sm:text-4xl">{s.v}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-soft">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-14 sm:py-16">
        <SectionHead title={t.aboutPage.valuesTitle} align="center" />
        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="card flex gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-3"><v.icon size={20} /></span>
              <div>
                <h3 className="text-base font-bold text-navy">{v.title}</h3>
                <p className="mt-1.5 text-[13px] leading-6 text-slate-soft">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy py-14 sm:py-16">
        <div className="container-x">
          <SectionHead title={t.aboutPage.teamTitle} sub={t.aboutPage.teamNote} light />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[t.aboutPage.team1, t.aboutPage.team2, t.aboutPage.team3, t.aboutPage.team4].map((role, i) => (
              <div key={i} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center">
                <div className="mx-auto flex h-20 w-20 items-end justify-center overflow-hidden rounded-full bg-gradient-to-b from-gold/30 to-gold/5">
                  <Users size={34} className="mb-3 text-gold" />
                </div>
                <p className="mt-4 text-sm font-bold text-white">{["Amira", "Youssef", "Sara", "Mika"][i]}</p>
                <p className="mt-1 text-[11px] font-semibold text-white/45">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-14 sm:py-16">
        <div className="flex flex-col items-center gap-5 rounded-[32px] bg-gold p-8 text-center sm:p-12">
          <Sparkles size={28} className="text-navy" />
          <h2 className="text-balance text-2xl font-extrabold text-navy sm:text-3xl">{t.aboutPage.ctaTitle}</h2>
          <p className="max-w-xl text-sm leading-6 text-navy/70">{t.aboutPage.ctaText}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/destinations" className="btn-navy">{t.nav.destinations}</Link>
            <Link to="/packages" className="btn-outline border-navy/20 bg-white/50">{t.nav.packages}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
