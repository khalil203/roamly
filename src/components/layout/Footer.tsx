import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Camera, Download, MessageCircle, Play, MapPin, Mail, Phone, ShieldCheck } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { LANG_META } from "../../i18n";
import type { Lang } from "../../types";

export default function Footer() {
  const { t, lang, setLang, notify } = useApp();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      notify(t.auth.invalidEmail, "error");
      return;
    }
    setDone(true);
    setEmail("");
    notify(t.common.success, "success");
  };

  const explore = [
    { to: "/tours", label: t.nav.tours },
    { to: "/destinations", label: t.nav.destinations },
    { to: "/hotels", label: t.nav.hotels },
    { to: "/packages", label: t.nav.packages },
    { to: "/experiences", label: t.nav.experiences }
  ];
  const company = [
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact },
    { to: "/faq", label: t.footer.faq },
    { to: "/credits", label: t.footer.credits }
  ];
  const support = [
    { to: "/terms", label: t.footer.terms },
    { to: "/privacy", label: t.footer.privacy },
    { to: "/faq", label: t.footer.faq },
    { to: "/account", label: t.nav.account }
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.15fr_2fr] lg:py-16">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <img src={`${import.meta.env.BASE_URL}logo-mark.svg`} alt="" className="h-10 w-10" />
            <span className="leading-none">
              <span className="block text-xl font-extrabold tracking-[0.14em]">ROAMLY</span>
              <span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.3em] text-gold">{t.footer.newsletter}</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">{t.footer.about}</p>
          <div className="mt-6 space-y-2 text-[13px] text-white/60">
            <p className="flex items-center gap-2"><MapPin size={14} className="text-gold" /> {t.footer.address}</p>
            <p className="flex items-center gap-2"><Mail size={14} className="text-gold" /> hello@roamly.travel</p>
            <p className="flex items-center gap-2"><Phone size={14} className="text-gold" /> +971 4 000 1234</p>
          </div>
          <div className="mt-6 flex gap-2">
            {[Camera, MessageCircle, Play].map((Icon, i) => (
              <span key={i} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold hover:text-gold">
                <Icon size={15} />
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          <FooterCol title={t.footer.explore} links={explore} />
          <FooterCol title={t.footer.company} links={company} />
          <FooterCol title={t.footer.support} links={support} />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <h3 className="text-base font-bold">{t.home.newsletterTitle}</h3>
            <p className="mt-1 text-xs leading-5 text-white/50">{t.home.newsletterText}</p>
            {done ? (
              <p className="mt-4 text-sm font-semibold text-gold">✓ {t.common.success}</p>
            ) : (
              <form onSubmit={subscribe} className="mt-4 flex max-w-sm rounded-full border border-white/15 bg-white/5 p-1">
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.home.newsletterPlaceholder}
                  className="min-w-0 flex-1 bg-transparent px-4 text-xs text-white outline-none placeholder:text-white/35" />
                <button type="submit" className="btn-gold btn-sm shrink-0 !px-4">
                  {t.home.newsletterCta} <ArrowRight size={13} className="rtl:rotate-180" />
                </button>
              </form>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-white/45">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5"><ShieldCheck size={13} className="text-gold" /> {t.footer.paymentNote}</span>
            <Link to="/install" className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 font-bold text-gold transition hover:bg-gold hover:text-navy"><Download size={13} /> {t.install.cta}</Link>
            <div className="flex gap-1.5">
              {LANG_META.map((l) => (
                <button key={l.code} type="button" onClick={() => setLang(l.code as Lang)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${lang === l.code ? "bg-gold text-navy" : "text-white/50 hover:text-white"}`}>
                  {l.native}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-[11px] text-white/40 sm:flex-row">
            <p>© 2026 ROAMLY. {t.footer.rights}</p>
            <p>{t.footer.madeWith}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.to + l.label}>
            <Link to={l.to} className="text-[13px] text-white/60 transition hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
