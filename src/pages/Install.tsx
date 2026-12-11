import { Link } from "react-router-dom";
import { Apple, CheckCircle2, Download, MonitorSmartphone, Share, Smartphone, WifiOff } from "lucide-react";
import { useApp } from "../store/AppContext";
import { useInstall } from "../lib/useInstall";

export default function Install() {
  const { t, notify } = useApp();
  const { canInstall, installed, ios, install } = useInstall();

  const start = async () => {
    if (installed) return;
    if (canInstall) {
      const ok = await install();
      if (ok) notify(t.install.installed, "success");
      return;
    }
    document.getElementById("install-steps")?.scrollIntoView({ behavior: "smooth", block: "start" });
    notify(t.install.hint, "info");
  };

  const platforms = [
    { icon: Apple, title: t.install.iosTitle, steps: [t.install.iosStep1, t.install.iosStep2, t.install.iosStep3], active: ios },
    { icon: Smartphone, title: t.install.androidTitle, steps: [t.install.androidStep1, t.install.androidStep2, t.install.androidStep3], active: !ios && /android/i.test(navigator.userAgent) },
    { icon: MonitorSmartphone, title: t.install.desktopTitle, steps: [t.install.desktopStep1, t.install.desktopStep2, t.install.desktopStep3], active: false }
  ];

  return (
    <div className="pb-16">
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute -end-24 -top-24 h-72 w-72 rounded-full border border-gold/15" />
        <div className="absolute -bottom-32 -start-20 h-80 w-80 rounded-full bg-gold/5 blur-2xl" />
        <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
              <Download size={12} /> {t.install.cta}
            </span>
            <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{t.install.title}</h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/60 sm:text-base">{t.install.subtitle}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button type="button" onClick={start} disabled={installed}
                className={`btn-gold ${installed ? "pointer-events-none opacity-70" : ""}`}>
                {installed ? <CheckCircle2 size={16} /> : <Download size={16} />}
                {installed ? t.install.installed : t.install.installNow}
              </button>
              <span className="text-[11px] text-white/40">{t.install.note}</span>
            </div>
            <div className="mt-7 grid gap-2 text-[12px] text-white/55 sm:grid-cols-3">
              {[
                { icon: CheckCircle2, label: t.install.devices },
                { icon: CheckCircle2, label: t.install.offlineTitle },
                { icon: CheckCircle2, label: t.footer.paymentNote }
              ].map((x, i) => (
                <span key={i} className="inline-flex items-center gap-1.5"><x.icon size={13} className="text-gold" /> {x.label}</span>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[260px]">
            <div className="rounded-[2.2rem] border border-white/15 bg-white/5 p-2 shadow-soft">
              <div className="overflow-hidden rounded-[1.8rem]">
                <div className="relative aspect-[9/19]">
                  <img src={`${import.meta.env.BASE_URL}screenshots/mobile-home.jpg`} alt={t.install.title} className="h-full w-full object-cover" />
                  <span className="absolute inset-x-3 bottom-3 rounded-xl bg-navy/80 px-3 py-2 text-center text-[9px] font-bold uppercase tracking-[0.18em] text-gold backdrop-blur">ROAMLY · {t.install.offlineTitle}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="install-steps" className="container-x scroll-mt-24 py-12 sm:py-16">
        <h2 className="text-2xl font-extrabold text-navy">{t.install.cta}</h2>
        <p className="mt-1 text-sm text-slate-soft">{t.install.hint}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {platforms.map((p) => (
            <div key={p.title} className={`card p-5 ${p.active ? "ring-2 ring-gold/60" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold-3"><p.icon size={18} /></span>
                {p.active && <span className="badge-gold">✓</span>}
              </div>
              <h3 className="mt-3 text-base font-bold text-navy">{p.title}</h3>
              <ol className="mt-3 space-y-2.5">
                {p.steps.map((s, i) => (
                  <li key={i} className="flex gap-2.5 text-[12px] leading-5 text-slate-soft">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ivory text-[10px] font-bold text-navy">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x">
        <div className="grid items-center gap-5 rounded-3xl bg-ivory p-6 sm:p-8 md:grid-cols-[auto_1fr_auto]">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold"><WifiOff size={20} /></span>
          <div>
            <h2 className="text-lg font-bold text-navy">{t.install.offlineTitle}</h2>
            <p className="mt-1 max-w-2xl text-[12px] leading-6 text-slate-soft">{t.install.offlineText}</p>
          </div>
          <Link to="/tours" className="btn-navy btn-sm">{t.nav.tours} <Share size={13} /></Link>
        </div>
      </section>
    </div>
  );
}
