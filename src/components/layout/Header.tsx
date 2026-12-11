import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown, Globe, Heart, Download, Menu, Search, UserRound, X, Wallet, LogOut, LayoutDashboard,
  CalendarDays, MapPin, Check, Sparkles
} from "lucide-react";
import { useApp } from "../../store/AppContext";
import { LANG_META, CURRENCY_CODES } from "../../i18n";
import type { Currency, Lang } from "../../types";

function useStuck() {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return stuck;
}

export default function Header() {
  const { t, lang, setLang, currency, setCurrency, wishlist, user, logout, notify } = useApp();
  const [open, setOpen] = useState<null | "lang" | "currency" | "account" | "mobile">(null);
  const [q, setQ] = useState("");
  const stuck = useStuck();
  const location = useLocation();
  const navigate = useNavigate();
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => { setOpen(null); }, [location.pathname]);

  const links = [
    { to: "/tours", label: t.nav.tours },
    { to: "/destinations", label: t.nav.destinations },
    { to: "/hotels", label: t.nav.hotels },
    { to: "/packages", label: t.nav.packages },
    { to: "/experiences", label: t.nav.experiences },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact }
  ];

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/tours?q=${encodeURIComponent(q)}`);
    setOpen(null);
  };

  return (
    <>
      <div className="bg-navy text-center text-[11px] font-semibold text-white/70">
        <div className="container-x flex items-center justify-center gap-2 py-2">
          <Sparkles size={12} className="text-gold" />
          <span>{t.common.demoNotice}</span>
        </div>
      </div>
      <header className={`sticky top-0 z-50 border-b bg-ivory/95 backdrop-blur transition-shadow ${stuck ? "border-navy/10 shadow-[0_10px_30px_-24px_rgba(7,24,45,0.5)]" : "border-transparent"}`}>
        <div className="container-x flex h-[70px] items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <img src={`${import.meta.env.BASE_URL}logo-mark.svg`} alt="" className="h-9 w-9" />
            <span className="leading-none">
              <span className="block text-[19px] font-extrabold tracking-[0.14em] text-navy">ROAMLY</span>
              <span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.3em] text-gold-3">{t.footer.newsletter}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to}
                className={({ isActive }) => `rounded-full px-3 py-2 text-[13px] font-semibold transition ${isActive ? "bg-navy/5 text-navy" : "text-navy/70 hover:bg-navy/5 hover:text-navy"}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <form onSubmit={submitSearch} className="hidden items-center rounded-full border border-navy/10 bg-white pl-3 pr-1 transition focus-within:border-gold xl:flex">
              <Search size={14} className="text-navy/40" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.toursPage.searchPlaceholder}
                className="w-28 bg-transparent px-2 py-2 text-xs outline-none placeholder:text-navy/35 2xl:w-40" />
            </form>

            <div className="relative">
              <button type="button" onClick={() => setOpen(open === "lang" ? null : "lang")}
                className="flex items-center gap-1 rounded-full px-2.5 py-2 text-xs font-bold text-navy/70 transition hover:bg-navy/5 hover:text-navy" aria-expanded={open === "lang"}>
                <Globe size={16} />
                <span className="hidden sm:inline">{LANG_META.find((x) => x.code === lang)?.native}</span>
                <ChevronDown size={12} className="hidden sm:block" />
              </button>
              {open === "lang" && (
                <div className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-navy/10 bg-white p-1.5 shadow-soft">
                  {LANG_META.map((l) => (
                    <button key={l.code} type="button"
                      onClick={() => { setLang(l.code as Lang); setOpen(null); }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-navy transition hover:bg-ivory">
                      <span>{l.native}</span>
                      {lang === l.code && <Check size={14} className="text-gold-3" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative hidden sm:block">
              <button type="button" onClick={() => setOpen(open === "currency" ? null : "currency")}
                className="flex items-center gap-1 rounded-full px-2.5 py-2 text-xs font-bold text-navy/70 transition hover:bg-navy/5 hover:text-navy" aria-expanded={open === "currency"}>
                <Wallet size={15} />
                {currency}
                <ChevronDown size={12} />
              </button>
              {open === "currency" && (
                <div className="absolute end-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-2xl border border-navy/10 bg-white p-1.5 shadow-soft">
                  {CURRENCY_CODES.map((c) => (
                    <button key={c} type="button"
                      onClick={() => { setCurrency(c as Currency); setOpen(null); }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-navy transition hover:bg-ivory">
                      {c}
                      {currency === c && <Check size={14} className="text-gold-3" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/install" aria-label={t.install.cta} title={t.install.cta}
              className="hidden h-9 w-9 items-center justify-center rounded-full text-navy/70 transition hover:bg-navy/5 hover:text-navy sm:flex">
              <Download size={18} />
            </Link>

            <Link to="/account?tab=wishlist" aria-label={t.nav.wishlist}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-navy/70 transition hover:bg-navy/5 hover:text-navy">
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span className="absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-navy">{wishlist.length}</span>
              )}
            </Link>

            <div className="relative hidden sm:block">
              {user ? (
                <>
                  <button type="button" onClick={() => setOpen(open === "account" ? null : "account")}
                    className="flex items-center gap-2 rounded-full border border-navy/10 bg-white py-1 pe-1 ps-3 transition hover:border-navy/25" aria-expanded={open === "account"}>
                    <span className="max-w-24 truncate text-xs font-bold text-navy">{user.name}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-navy" style={{ background: user.avatarColor }}>{user.name.charAt(0)}</span>
                  </button>
                  {open === "account" && (
                    <div className="absolute end-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-navy/10 bg-white p-1.5 shadow-soft">
                      <p className="truncate px-3 py-2 text-[11px] font-semibold text-slate-soft">{user.email}</p>
                      <Link to="/account" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-ivory"><UserRound size={15} /> {t.account.title}</Link>
                      <Link to="/account?tab=bookings" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-ivory"><CalendarDays size={15} /> {t.account.bookings}</Link>
                      <Link to="/account?tab=wishlist" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-ivory"><Heart size={15} /> {t.nav.wishlist}</Link>
                      {user.role === "admin" && (
                        <Link to="/admin" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-gold-3 hover:bg-gold/10"><LayoutDashboard size={15} /> {t.nav.admin}</Link>
                      )}
                      <button type="button" onClick={() => { logout(); notify(t.account.logout + " ✓", "info"); navigate("/"); }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"><LogOut size={15} /> {t.account.logout}</button>
                    </div>
                  )}
                </>
              ) : (
                <Link to="/login" className="btn-navy btn-sm hidden md:inline-flex">{t.nav.login}</Link>
              )}
            </div>

            <button type="button" onClick={() => setOpen(open === "mobile" ? null : "mobile")} aria-label={t.nav.menu}
              className="flex h-9 w-9 items-center justify-center rounded-full text-navy transition hover:bg-navy/5 lg:hidden">
              {open === "mobile" ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open === "mobile" && (
          <div className="border-t border-navy/8 bg-ivory lg:hidden">
            <div className="container-x grid gap-1 py-4">
              <form onSubmit={submitSearch} className="mb-2 flex items-center rounded-2xl border border-navy/10 bg-white px-3">
                <Search size={15} className="text-navy/40" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.toursPage.searchPlaceholder}
                  className="w-full bg-transparent px-2 py-2.5 text-sm outline-none" />
              </form>
              {[{ to: "/", label: t.nav.home }, ...links].map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(null)}
                  className={({ isActive }) => `rounded-xl px-3 py-2.5 text-sm font-semibold ${isActive ? "bg-navy text-white" : "text-navy hover:bg-navy/5"}`}>
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-navy/8 pt-3">
                {LANG_META.map((l) => (
                  <button key={l.code} type="button" onClick={() => setLang(l.code as Lang)}
                    className={`chip ${lang === l.code ? "chip-active" : ""}`}>{l.native}</button>
                ))}
                <span className="mx-1 h-4 w-px bg-navy/10" />
                {CURRENCY_CODES.map((c) => (
                  <button key={c} type="button" onClick={() => setCurrency(c as Currency)}
                    className={`chip ${currency === c ? "chip-active" : ""}`}>{c}</button>
                ))}
              </div>
              <Link to="/install" onClick={() => setOpen(null)} className="btn-gold btn-sm mt-2 w-full"><Download size={14} /> {t.install.cta}</Link>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {user ? (
                  <>
                    <Link to="/account" onClick={() => setOpen(null)} className="btn-outline btn-sm"><UserRound size={14} /> {t.account.title}</Link>
                    <button type="button" onClick={() => { logout(); setOpen(null); navigate("/"); }} className="btn-outline btn-sm text-red-600"><LogOut size={14} /> {t.account.logout}</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setOpen(null)} className="btn-navy btn-sm"><UserRound size={14} /> {t.nav.login}</Link>
                    <Link to="/register" onClick={() => setOpen(null)} className="btn-outline btn-sm"><MapPin size={14} /> {t.nav.register}</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
      {open && open !== "mobile" && <button aria-label="close menu" className="fixed inset-0 z-40 bg-navy/20 lg:hidden" onClick={() => setOpen(null)} />}
      <span className="hidden" dir={dir} />
    </>
  );
}
