import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  CalendarDays, Heart, UserRound, Users, Settings2, ShieldCheck, Bell, LogOut, Download, X,
  Plane, MapPin, Star, Plus, Trash2, Wallet
} from "lucide-react";
import { useApp } from "../store/AppContext";
import { LANG_META, CURRENCY_CODES } from "../i18n";
import { pick, EmptyState, Price, SectionHead } from "../components/ui";
import { TourCard } from "../components/cards";
import type { Booking, BookingStatus, Lang, Currency } from "../types";

const TABS = ["overview", "bookings", "wishlist", "profile", "travelers", "preferences", "security", "notifications"] as const;
type Tab = (typeof TABS)[number];

function statusClass(s: BookingStatus) {
  return s === "confirmed" || s === "completed" ? "badge-green" : s === "cancelled" || s === "refunded" ? "badge-red" : "badge-amber";
}

export default function Account() {
  const app = useApp();
  const { t, user, bookings, wishlist, tours, cancelBooking, updateUser, logout, notify, addReview, lang: language, setLang, currency, setCurrency } = app;
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const tab = (TABS.includes((params.get("tab") || "overview") as Tab) ? params.get("tab") : "overview") as Tab;
  const setTab = (x: Tab) => setParams(x === "overview" ? {} : { tab: x });
  const [filter, setFilter] = useState<"upcoming" | "past" | "all">("upcoming");
  const [reviewFor, setReviewFor] = useState<Booking | null>(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const myBookings = useMemo(() => user ? bookings.filter((b) => b.email === user.email) : [], [bookings, user]);
  const wished = useMemo(() => tours.filter((x) => wishlist.includes(x.id)), [tours, wishlist]);

  const filtered = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    if (filter === "upcoming") return myBookings.filter((b) => b.startDate >= today && b.status !== "cancelled");
    if (filter === "past") return myBookings.filter((b) => b.startDate < today || b.status === "cancelled");
    return myBookings;
  }, [myBookings, filter]);

  if (!user) {
    return (
      <div className="container-x py-16 sm:py-24">
        <div className="mx-auto max-w-md text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold-3"><UserRound size={30} /></span>
          <h1 className="mt-5 text-2xl font-bold text-navy">{t.account.title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-soft">{t.auth.mustLogin}</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/login" className="btn-navy">{t.nav.login}</Link>
            <Link to="/register" className="btn-outline">{t.nav.register}</Link>
          </div>
        </div>
      </div>
    );
  }

  const spent = myBookings.filter((b) => !["cancelled", "refunded"].includes(b.status)).reduce((s, b) => s + b.total, 0);
  const next = myBookings.filter((b) => b.status === "confirmed" && b.startDate >= new Date().toISOString().slice(0, 10)).sort((a, b) => a.startDate.localeCompare(b.startDate))[0];

  const download = (b: Booking) => {
    const lines = [
      "ROAMLY — Booking confirmation (demo)", "=".repeat(40),
      `${t.confirmation.reference}: ${b.ref}`, `${t.confirmation.status}: ${t.status[b.status]}`,
      `${t.confirmation.lead}: ${b.leadName}`, `${t.confirmation.date}: ${b.startDate} → ${b.endDate}`,
      `${t.confirmation.guests}: ${b.guests}`, `${t.confirmation.total}: ${b.total} ${b.currency}`,
      `${t.confirmation.method}: ${b.payment.method}`, "", t.common.demoNotice
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url; a.download = `${b.ref}.txt`; a.click();
    URL.revokeObjectURL(url);
    notify(t.common.download + " ✓", "success");
  };

  const submitReview = () => {
    if (!reviewFor) return;
    addReview({
      id: `rev-user-${Date.now()}`, tourId: reviewFor.itemId, name: user.name, country: user.country || "UAE",
      rating, date: new Date().toISOString().slice(0, 10), quoteKey: "q1", text: reviewText, avatarColor: user.avatarColor
    });
    setReviewFor(null); setReviewText(""); setRating(5);
    notify(t.account.reviewThanks, "success");
  };

  const navItems: { key: Tab; label: string; icon: typeof UserRound }[] = [
    { key: "overview", label: t.account.overview, icon: UserRound },
    { key: "bookings", label: t.account.bookings, icon: CalendarDays },
    { key: "wishlist", label: t.account.wishlist, icon: Heart },
    { key: "profile", label: t.account.profile, icon: UserRound },
    { key: "travelers", label: t.account.travelers, icon: Users },
    { key: "preferences", label: t.account.preferences, icon: Settings2 },
    { key: "security", label: t.account.security, icon: ShieldCheck },
    { key: "notifications", label: t.account.notifications, icon: Bell }
  ];

  return (
    <div className="bg-ivory">
      <div className="bg-navy">
        <div className="container-x flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full text-xl font-extrabold text-navy" style={{ background: user.avatarColor }}>{user.name.charAt(0)}</span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-2">{t.account.title}</p>
              <h1 className="text-2xl font-bold text-white">{t.account.welcome.replace("{name}", user.name)}</h1>
              <p className="text-xs text-white/50">{user.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {user.role === "admin" && <Link to="/admin" className="btn-gold btn-sm">{t.nav.admin}</Link>}
            <button type="button" onClick={() => { logout(); navigate("/"); }} className="btn-outline btn-sm border-white/20 bg-transparent text-white hover:bg-white hover:text-navy"><LogOut size={14} /> {t.account.logout}</button>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-8 py-10 lg:grid-cols-[230px_1fr]">
        <aside>
          <div className="sticky top-24 space-y-1 rounded-2xl bg-white p-2 shadow-card">
            {navItems.map((n) => (
              <button key={n.key} type="button" onClick={() => setTab(n.key)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${tab === n.key ? "bg-navy text-white" : "text-navy/70 hover:bg-ivory"}`}>
                <n.icon size={16} /> {n.label}
                {n.key === "bookings" && myBookings.length > 0 && <span className="ms-auto rounded-full bg-gold px-1.5 text-[10px] font-bold text-navy">{myBookings.length}</span>}
                {n.key === "wishlist" && wishlist.length > 0 && <span className="ms-auto rounded-full bg-gold px-1.5 text-[10px] font-bold text-navy">{wishlist.length}</span>}
              </button>
            ))}
          </div>
        </aside>

        <div className="min-w-0">
          {tab === "overview" && (
            <div className="space-y-6">
              <p className="text-sm leading-6 text-slate-soft">{t.account.overviewText}</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { icon: CalendarDays, v: myBookings.length, l: t.account.totalTrips },
                  { icon: Wallet, v: <Price usd={spent} />, l: t.account.totalSpent },
                  { icon: Heart, v: wishlist.length, l: t.account.savedDestinations }
                ].map((s, i) => (
                  <div key={i} className="card p-5">
                    <s.icon size={18} className="text-gold-3" />
                    <p className="mt-3 text-xl font-extrabold text-navy">{s.v}</p>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-soft">{s.l}</p>
                  </div>
                ))}
              </div>

              {next ? (
                <div className="card overflow-hidden">
                  <div className="flex flex-col sm:flex-row">
                    <img src={next.image} alt="" className="h-40 w-full object-cover sm:h-auto sm:w-48" />
                    <div className="flex-1 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="badge-green">{t.account.upcoming}</span>
                        <span className="text-[11px] font-bold text-slate-soft">{next.ref}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-bold text-navy">{pick(next.itemName, language)}</h3>
                      <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-slate-soft"><MapPin size={13} className="text-gold-3" /> {next.startDate} → {next.endDate}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <Price usd={next.total} className="text-lg text-navy" />
                        <Link to={`/confirmation/${next.ref}`} className="btn-outline btn-sm">{t.account.viewBooking}</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <EmptyState icon={<Plane size={24} />} title={t.account.noUpcoming} text={t.account.noBookingsText}
                  action={<Link to="/tours" className="btn-navy btn-sm">{t.account.browseTours}</Link>} />
              )}

              <SectionHead title={t.account.recommended} action={<Link to="/tours" className="link-arrow">{t.common.viewAll}</Link>} />
              <div className="grid gap-5 sm:grid-cols-2">
                {tours.filter((x) => x.published).slice(0, 2).map((x) => <TourCard key={x.id} tour={x} />)}
              </div>
            </div>
          )}

          {tab === "bookings" && (
            <div>
              <div className="mb-5 flex gap-1.5">
                {(["upcoming", "past", "all"] as const).map((f) => (
                  <button key={f} type="button" onClick={() => setFilter(f)} className={`chip ${filter === f ? "chip-active" : ""}`}>
                    {f === "upcoming" ? t.account.upcoming : f === "past" ? t.account.past : t.account.all}
                  </button>
                ))}
              </div>
              {filtered.length ? (
                <div className="space-y-3">
                  {filtered.map((b) => (
                    <article key={b.ref} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                      <img src={b.image} alt="" className="h-24 w-full rounded-xl object-cover sm:w-32" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={statusClass(b.status)}>{t.status[b.status]}</span>
                          <span className="text-[11px] font-bold text-slate-soft">{b.ref}</span>
                        </div>
                        <h3 className="mt-1.5 truncate text-base font-bold text-navy">{pick(b.itemName, language)}</h3>
                        <p className="mt-0.5 flex flex-wrap gap-x-3 text-[11px] font-semibold text-slate-soft">
                          <span>{b.startDate} → {b.endDate}</span>
                          <span>{t.account.bookingFor.replace("{n}", String(b.guests))}</span>
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        <Price usd={b.total} className="me-2 text-base text-navy" />
                        <Link to={`/confirmation/${b.ref}`} className="btn-outline btn-sm">{t.account.viewBooking}</Link>
                        <button type="button" onClick={() => download(b)} className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-navy" aria-label="download"><Download size={14} /></button>
                        {b.status === "confirmed" && b.itemType === "tour" && (
                          <button type="button" onClick={() => setReviewFor(b)} className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 text-gold-3" aria-label="review"><Star size={14} /></button>
                        )}
                        {b.status === "confirmed" && (
                          <button type="button" onClick={() => { if (window.confirm(t.account.cancelConfirm)) { cancelBooking(b.ref); notify(t.account.canceled, "info"); } }}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-600" aria-label="cancel"><X size={14} /></button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState icon={<CalendarDays size={24} />} title={t.account.noBookings} text={t.account.emptyTrips}
                  action={<Link to="/tours" className="btn-navy btn-sm">{t.account.browseTours}</Link>} />
              )}
            </div>
          )}

          {tab === "wishlist" && (
            wished.length ? (
              <div className="grid gap-5 sm:grid-cols-2">{wished.map((x) => <TourCard key={x.id} tour={x} />)}</div>
            ) : (
              <EmptyState icon={<Heart size={24} />} title={t.account.noWishlist} text={t.account.noWishlistText}
                action={<Link to="/tours" className="btn-navy btn-sm">{t.account.browseTours}</Link>} />
            )
          )}

          {tab === "profile" && (
            <ProfileForm />
          )}

          {tab === "travelers" && <Travelers />}

          {tab === "preferences" && (
            <div className="card max-w-xl space-y-5 p-6">
              <div>
                <label className="label">{t.account.languagePref}</label>
                <div className="flex gap-2">
                  {LANG_META.map((l) => (
                    <button key={l.code} type="button" onClick={() => setLang(l.code as Lang)} className={`chip ${language === l.code ? "chip-active" : ""}`}>{l.native}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">{t.account.currencyPref}</label>
                <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="input">
                  {CURRENCY_CODES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-3 border-t border-navy/8 pt-4">
                <label className="flex items-center justify-between text-sm font-semibold text-navy">
                  {t.account.emailUpdates}
                  <input type="checkbox" checked={user.prefs.notifications} className="h-5 w-5 accent-gold"
                    onChange={(e) => { updateUser({ prefs: { ...user.prefs, notifications: e.target.checked } }); notify(t.account.savedPrefs); }} />
                </label>
                <label className="flex items-center justify-between text-sm font-semibold text-navy">
                  {t.account.marketing}
                  <input type="checkbox" checked={user.prefs.marketing} className="h-5 w-5 accent-gold"
                    onChange={(e) => { updateUser({ prefs: { ...user.prefs, marketing: e.target.checked } }); notify(t.account.savedPrefs); }} />
                </label>
              </div>
            </div>
          )}

          {tab === "security" && (
            <div className="max-w-xl space-y-4">
              <form onSubmit={(e) => { e.preventDefault(); notify(t.account.passwordUpdated, "success"); }} className="card space-y-4 p-6">
                <h2 className="text-base font-bold text-navy">{t.account.changePassword}</h2>
                <div><label className="label">{t.account.currentPassword}</label><input type="password" className="input" required /></div>
                <div><label className="label">{t.account.newPassword}</label><input type="password" minLength={6} className="input" required /></div>
                <button type="submit" className="btn-navy btn-sm">{t.account.updatePassword}</button>
              </form>
              <div className="card border-red-100 p-6">
                <h2 className="text-base font-bold text-red-600">{t.account.deleteAccount}</h2>
                <p className="mt-1 text-xs leading-5 text-slate-soft">{t.account.deleteNote}</p>
                <button type="button" onClick={() => { if (window.confirm(t.account.deleteNote)) { app.resetAll(); navigate("/"); } }}
                  className="btn-outline btn-sm mt-4 border-red-200 text-red-600 hover:bg-red-50"><Trash2 size={14} /> {t.account.deleteAccount}</button>
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="card max-w-xl space-y-1 p-6">
              {[t.account.emailUpdates, t.account.marketing, t.home.offersKicker, t.footer.newsletter].map((label, i) => (
                <label key={i} className="flex items-center justify-between border-b border-navy/8 py-3 text-sm font-semibold text-navy last:border-0">
                  {label}
                  <input type="checkbox" defaultChecked={i < 2} className="h-5 w-5 accent-gold" onChange={() => notify(t.account.savedPrefs)} />
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {reviewFor && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/50 p-4 sm:items-center">
          <div className="w-full max-w-md rounded-3xl bg-white p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-navy">{t.account.reviewTitle}</h3>
                <p className="text-xs text-slate-soft">{pick(reviewFor.itemName, language)}</p>
              </div>
              <button type="button" onClick={() => setReviewFor(null)} className="text-navy/40 hover:text-navy"><X size={18} /></button>
            </div>
            <div className="mt-4 flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setRating(n)} aria-label={`${n} stars`}>
                  <Star size={26} className={n <= rating ? "fill-gold text-gold" : "text-navy/20"} />
                </button>
              ))}
            </div>
            <label className="label mt-4">{t.account.yourReview}</label>
            <textarea rows={4} value={reviewText} onChange={(e) => setReviewText(e.target.value)} className="input resize-none" />
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setReviewFor(null)} className="btn-ghost btn-sm">{t.common.cancel}</button>
              <button type="button" onClick={submitReview} className="btn-gold btn-sm" disabled={!reviewText.trim()}>{t.account.submitReview}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProfileForm() {
  const { t, user, updateUser, notify } = useApp();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: user?.phone || "", country: user?.country || "UAE" });
  if (!user) return null;
  return (
    <form onSubmit={(e) => { e.preventDefault(); updateUser(form); notify(t.account.profileSaved); }} className="card max-w-xl space-y-4 p-6">
      <h2 className="text-base font-bold text-navy">{t.account.editProfile}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">{t.auth.fullName}</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" /></div>
        <div><label className="label">{t.auth.email}</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" /></div>
        <div><label className="label">{t.auth.phone}</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" /></div>
        <div><label className="label">{t.auth.country}</label><input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="input" /></div>
      </div>
      <button type="submit" className="btn-navy btn-sm">{t.common.saveChanges}</button>
    </form>
  );
}

function Travelers() {
  const { t, user, updateUser, notify } = useApp();
  const [form, setForm] = useState({ name: "", relation: "Family", passport: "", dob: "" });
  if (!user) return null;
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    updateUser({ travelers: [...user.travelers, { id: `trv-${Date.now()}`, ...form }] });
    setForm({ name: "", relation: "Family", passport: "", dob: "" });
    notify(t.account.travelerAdded);
  };
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {user.travelers.map((tr) => (
          <div key={tr.id} className="card flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold-3"><Users size={17} /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-navy">{tr.name}</p>
              <p className="text-[11px] text-slate-soft">{tr.relation}{tr.passport ? ` · ${tr.passport}` : ""}</p>
            </div>
            <button type="button" onClick={() => { updateUser({ travelers: user.travelers.filter((x) => x.id !== tr.id) }); notify(t.account.travelerRemoved, "info"); }}
              className="text-red-400 hover:text-red-600" aria-label="remove"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
      <form onSubmit={add} className="card grid gap-3 p-5 sm:grid-cols-2">
        <div><label className="label">{t.account.travelerName}</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" /></div>
        <div><label className="label">{t.account.relation}</label><input value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })} className="input" /></div>
        <div><label className="label">{t.account.passport}</label><input value={form.passport} onChange={(e) => setForm({ ...form, passport: e.target.value })} className="input" /></div>
        <div><label className="label">{t.account.dob}</label><input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className="input" /></div>
        <button type="submit" className="btn-outline btn-sm justify-self-start"><Plus size={14} /> {t.account.addTraveler}</button>
      </form>
    </div>
  );
}
