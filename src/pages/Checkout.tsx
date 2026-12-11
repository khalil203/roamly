import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, CalendarDays, Check, CreditCard, Landmark, Lock, ShieldCheck,
  Smartphone, Users, MapPin, Info
} from "lucide-react";
import { useApp } from "../store/AppContext";
import { destinations } from "../data/destinations";
import { hotels } from "../data/hotels";
import { packages } from "../data/packages";
import { packageTitleLoc } from "../data/misc";
import { EXTRAS, calcPrice } from "../lib/pricing";
import { addDays, iso } from "../data/helpers";
import { pick, Price, EmptyState } from "../components/ui";
import type { Booking, Loc } from "../types";

type Step = 0 | 1 | 2 | 3;

export default function Checkout() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const { t, lang, user, tours, coupons, currency, addBooking, notify } = useApp();
  const navigate = useNavigate();

  const tour = tours.find((x) => x.slug === slug && x.published);
  const hotel = hotels.find((x) => x.slug === slug);
  const pkg = packages.find((x) => x.slug === slug);

  const item = useMemo(() => {
    if (tour) {
      const dest = destinations.find((d) => d.id === tour.destinationId);
      return {
        type: "tour" as const, id: tour.id, slug: tour.slug, name: tour.title, image: tour.image,
        unitPrice: tour.price, qtyLabel: dest ? pick(dest.name, lang) : "", link: `/tours/${tour.slug}`,
        start: params.get("date") || iso(addDays(new Date(), 3)), end: "", nights: undefined
      };
    }
    if (hotel) {
      const ci = params.get("checkin") || iso(addDays(new Date(), 3));
      const co = params.get("checkout") || iso(addDays(new Date(), 6));
      const nights = Math.max(1, Math.round((new Date(co).getTime() - new Date(ci).getTime()) / 86400000));
      const room = hotel.rooms.find((r) => r.key === params.get("room")) || hotel.rooms[0];
      return {
        type: "hotel" as const, id: hotel.id, slug: hotel.slug, name: hotel.name, image: hotel.image,
        unitPrice: room.price, qtyLabel: (t.roomTypes as Record<string, string>)[room.key] || room.key,
        link: `/hotels/${hotel.slug}`, start: ci, end: co, nights, room: room.key
      };
    }
    if (pkg) {
      const d = addDays(params.get("date") || iso(addDays(new Date(), 14)), pkg.days - 1);
      return {
        type: "package" as const, id: pkg.id, slug: pkg.slug, name: packageTitleLoc(pkg), image: pkg.image,
        unitPrice: pkg.price, qtyLabel: t.packagesPage.duration.replace("{d}", String(pkg.days)).replace("{n}", String(pkg.nights)),
        link: `/packages/${pkg.slug}`, start: params.get("date") || iso(addDays(new Date(), 14)), end: iso(d), nights: pkg.nights
      };
    }
    return null;
  }, [tour, hotel, pkg, params, lang, t]);

  const [step, setStep] = useState<Step>(0);
  const [adults] = useState(Number(params.get("adults")) || 2);
  const [children] = useState(Number(params.get("children")) || 0);
  const [extras, setExtras] = useState<string[]>(params.get("extras") ? params.get("extras")!.split(",").filter(Boolean) : []);
  const [promo, setPromo] = useState(params.get("promo") || "");
  const [promoPct, setPromoPct] = useState(0);
  const [form, setForm] = useState({
    name: user?.name || "", email: user?.email || "", phone: user?.phone || "",
    country: user?.country || "UAE", requests: ""
  });
  const [method, setMethod] = useState("card");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvc: "" });
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!user) navigate("/login", { state: { from: `/booking/${slug}` }, replace: true });
  }, [user, navigate, slug]);

  const price = useMemo(() => item ? calcPrice({
    itemType: item.type, unitPrice: item.unitPrice, adults, children, nights: item.nights, extras, promoPercent: promoPct
  }) : null, [item, adults, children, extras, promoPct]);

  if (!item || !price) {
    return <div className="container-x py-24"><EmptyState title={t.common.noResults} action={<Link to="/tours" className="btn-navy">{t.nav.tours}</Link>} /></div>;
  }
  if (!user) return null;

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const applyPromo = () => {
    const c = coupons.find((x) => x.code.toUpperCase() === promo.trim().toUpperCase() && x.active);
    if (!c) { notify(t.checkout.promoInvalid, "error"); return; }
    if (c.minSpend && item.unitPrice * (adults + children * 0.7) < c.minSpend) {
      notify(t.checkout.promoMin.replace("{price}", String(c.minSpend)), "error"); return;
    }
    setPromoPct(c.percent);
    notify(t.checkout.promoSuccess.replace("{n}", String(c.percent)), "success");
  };

  const validate = (s: Step) => {
    const errs: Record<string, string> = {};
    if (s === 0) {
      if (!form.name.trim()) errs.name = t.common.required;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t.checkout.invalidEmail;
      if (form.phone.trim().length < 6) errs.phone = t.checkout.invalidPhone;
    }
    if (s === 2) {
      if (method === "card") {
        if (card.number.replace(/\s/g, "").length !== 16) errs.card = t.checkout.invalidCard;
        if (!card.expiry.trim()) errs.expiry = t.common.required;
        if (!/^\d{3,4}$/.test(card.cvc)) errs.cvc = t.common.required;
      }
      if (!agree) errs.agree = t.checkout.termsError;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (!validate(step)) return;
    setStep((s) => Math.min(3, s + 1) as Step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => setStep((s) => Math.max(0, s - 1) as Step);

  const confirm = () => {
    if (!validate(2)) return;
    setProcessing(true);
    window.setTimeout(() => {
      const ref = `ROAM-2026-${1000 + Math.floor(Math.random() * 8000)}`;
      const booking: Booking = {
        ref, itemType: item.type, itemId: item.slug, itemName: item.name as Loc, image: item.image,
        startDate: item.start, endDate: item.end || iso(addDays(item.start, (tour?.days || 1) - 1)),
        adults, children, infants: 0, guests: adults + children, nights: item.nights, room: item.room,
        extras, leadName: form.name, email: form.email, phone: form.phone, country: form.country,
        requests: form.requests, promoCode: promoPct ? promo.toUpperCase() : undefined,
        subtotal: price.subtotal, discount: price.discount, taxes: price.taxes + price.service,
        total: price.total, currency, status: method === "bank" ? "awaiting" : "confirmed",
        payment: {
          method: method === "card" ? "Visa ···· 4242" : method === "paypal" ? "PayPal" : method === "apple" ? "Apple Pay" : "Bank transfer",
          status: method === "bank" ? "pending" : "paid",
          reference: `TXN-${Math.floor(880000 + Math.random() * 90000)}`, amount: price.total, currency,
          date: iso(new Date())
        },
        createdAt: new Date().toISOString()
      };
      addBooking(booking);
      notify(t.checkout.confirmed, "success");
      navigate(`/confirmation/${ref}`);
    }, 1200);
  };

  const steps = [t.checkout.stepDetails, t.checkout.stepExtras, t.checkout.stepPayment, t.checkout.stepConfirm];
  const methods = [
    { key: "card", label: "Credit / debit card", icon: CreditCard },
    { key: "paypal", label: "PayPal", icon: Smartphone },
    { key: "apple", label: "Apple Pay", icon: Smartphone },
    { key: "bank", label: "Bank transfer", icon: Landmark }
  ];

  return (
    <div className="bg-ivory">
      <div className="container-x py-8 sm:py-10">
        <Link to={item.link} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-soft hover:text-navy">
          <ArrowLeft size={14} className="rtl:rotate-180" /> {t.common.back}
        </Link>
        <h1 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">{t.checkout.title}</h1>

        <div className="mt-5 flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-1">
              <button type="button" onClick={() => i < step && setStep(i as Step)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${i === step ? "bg-navy text-white" : i < step ? "bg-gold/20 text-gold-3" : "bg-white text-slate-soft"}`}>
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${i === step ? "bg-gold text-navy" : i < step ? "bg-gold text-navy" : "bg-mist"}`}>
                  {i < step ? <Check size={11} /> : i + 1}
                </span>
                {s}
              </button>
              {i < steps.length - 1 && <span className="h-px w-4 bg-navy/10" />}
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0">
            <div className="card p-5 sm:p-6">
              {step === 0 && (
                <div>
                  <h2 className="text-lg font-bold text-navy">{t.checkout.leadTitle}</h2>
                  <p className="mt-1 text-xs leading-5 text-slate-soft">{t.checkout.leadSub}</p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div><label className="label">{t.checkout.fullName}</label><input value={form.name} onChange={(e) => set("name", e.target.value)} className="input" />{errors.name && <p className="field-error">{errors.name}</p>}</div>
                    <div><label className="label">{t.checkout.email}</label><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="input" />{errors.email && <p className="field-error">{errors.email}</p>}</div>
                    <div><label className="label">{t.checkout.phone}</label><input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="input" placeholder="+66 80 000 0000" />{errors.phone && <p className="field-error">{errors.phone}</p>}</div>
                    <div><label className="label">{t.checkout.country}</label>
                      <select value={form.country} onChange={(e) => set("country", e.target.value)} className="input">
                        {["Thailand", "UAE", "Saudi Arabia", "Qatar", "Lebanon", "Morocco", "France", "UK", "Egypt", "Germany", "Italy"].map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2"><label className="label">{t.checkout.requests} <span className="font-normal normal-case text-slate-soft">({t.common.optional})</span></label>
                      <textarea rows={3} value={form.requests} onChange={(e) => set("requests", e.target.value)} className="input resize-none" placeholder={t.checkout.requestsPlaceholder} />
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="text-lg font-bold text-navy">{t.checkout.extrasTitle}</h2>
                  <p className="mt-1 text-xs text-slate-soft">{t.checkout.extrasSub}</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {EXTRAS.map((ex) => {
                      const on = extras.includes(ex.key);
                      return (
                        <button key={ex.key} type="button" onClick={() => setExtras(on ? extras.filter((k) => k !== ex.key) : [...extras, ex.key])}
                          className={`flex items-center justify-between rounded-2xl border p-3.5 text-start transition ${on ? "border-gold bg-gold/5" : "border-navy/10 hover:border-navy/25"}`}>
                          <span className="flex items-center gap-2 text-[13px] font-bold text-navy">
                            <span className={`flex h-5 w-5 items-center justify-center rounded-md border ${on ? "border-gold bg-gold text-navy" : "border-navy/20"}`}>{on && <Check size={12} />}</span>
                            {(t.extras as Record<string, string>)[ex.key]}
                          </span>
                          <Price usd={ex.price} className="text-xs text-navy" />
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-6">
                    <label className="label">{t.checkout.promoTitle}</label>
                    <div className="flex gap-2">
                      <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="ROAMLY10" className="input uppercase" />
                      <button type="button" onClick={applyPromo} className="btn-outline shrink-0">{t.common.applyPromo}</button>
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-soft">{t.checkout.promoSub}</p>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="text-lg font-bold text-navy">{t.checkout.paymentTitle}</h2>
                  <p className="mt-1 text-xs text-slate-soft">{t.checkout.paymentSub}</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {methods.map((m) => (
                      <button key={m.key} type="button" onClick={() => setMethod(m.key)}
                        className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-start text-[13px] font-bold transition ${method === m.key ? "border-gold bg-gold/5 text-navy" : "border-navy/10 text-navy/70 hover:border-navy/25"}`}>
                        <m.icon size={18} className={method === m.key ? "text-gold-3" : "text-navy/40"} /> {m.label}
                      </button>
                    ))}
                  </div>
                  {method === "card" && (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="sm:col-span-2"><label className="label">{t.checkout.cardNumber}</label><input value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} className="input" placeholder="4242 4242 4242 4242" inputMode="numeric" />{errors.card && <p className="field-error">{errors.card}</p>}</div>
                      <div className="sm:col-span-2"><label className="label">{t.checkout.cardName}</label><input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className="input" /></div>
                      <div><label className="label">{t.checkout.expiry}</label><input value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} className="input" placeholder="12 / 28" />{errors.expiry && <p className="field-error">{errors.expiry}</p>}</div>
                      <div><label className="label">{t.checkout.cvc}</label><input value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} className="input" placeholder="123" inputMode="numeric" />{errors.cvc && <p className="field-error">{errors.cvc}</p>}</div>
                    </div>
                  )}
                  {method === "bank" && <p className="mt-4 rounded-xl bg-gold/10 p-3 text-[12px] leading-5 text-gold-3">{t.checkout.bankNote}</p>}
                  <p className="mt-4 flex items-start gap-2 rounded-xl bg-navy/[0.03] p-3 text-[11px] leading-5 text-slate-soft"><Lock size={14} className="mt-0.5 shrink-0 text-emerald-600" /> {t.checkout.demoNote}</p>
                  <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[12px] leading-5 text-slate-soft">
                    <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 accent-gold" />
                    <span>{t.checkout.agree} <Link to="/terms" className="font-bold text-navy hover:text-gold-3">{t.footer.terms}</Link></span>
                  </label>
                  {errors.agree && <p className="field-error">{errors.agree}</p>}
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="text-lg font-bold text-navy">{t.checkout.reviewTitle}</h2>
                  <p className="mt-1 text-xs text-slate-soft">{t.checkout.reviewSub}</p>
                  <div className="mt-4 space-y-2 rounded-2xl bg-ivory p-4 text-[13px]">
                    <p className="flex justify-between gap-3"><span className="text-slate-soft">{t.confirmation.lead}</span><span className="font-bold text-navy">{form.name}</span></p>
                    <p className="flex justify-between gap-3"><span className="text-slate-soft">{t.common.email}</span><span className="truncate font-semibold text-navy">{form.email}</span></p>
                    <p className="flex justify-between gap-3"><span className="text-slate-soft">{t.checkout.date}</span><span className="font-semibold text-navy">{item.start}{item.end ? ` → ${item.end}` : ""}</span></p>
                    <p className="flex justify-between gap-3"><span className="text-slate-soft">{t.checkout.guests}</span><span className="font-semibold text-navy">{adults + children}</span></p>
                    <p className="flex justify-between gap-3"><span className="text-slate-soft">{t.checkout.method}</span><span className="font-semibold text-navy">{methods.find((m) => m.key === method)?.label}</span></p>
                    {extras.length > 0 && <p className="flex justify-between gap-3"><span className="text-slate-soft">{t.checkout.extrasTitle}</span><span className="text-end font-semibold text-navy">{extras.map((k) => (t.extras as Record<string, string>)[k]).join(", ")}</span></p>}
                  </div>
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-[11px] leading-5 text-emerald-900">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0" /> {t.checkout.demoNote}
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-navy/8 pt-5">
                {step > 0 ? <button type="button" onClick={back} className="btn-ghost btn-sm"><ArrowLeft size={14} className="rtl:rotate-180" /> {t.checkout.back}</button> : <span />}
                {step < 3 ? (
                  <button type="button" onClick={next} className="btn-navy btn-sm">{t.checkout.continue} <ArrowRight size={14} className="rtl:rotate-180" /></button>
                ) : (
                  <button type="button" onClick={confirm} disabled={processing} className="btn-gold btn-sm">
                    {processing ? t.checkout.processing : t.checkout.placeBooking} {!processing && <Lock size={13} />}
                  </button>
                )}
              </div>
            </div>
          </div>

          <aside>
            <div className="sticky top-24 card overflow-hidden">
              <img src={item.image} alt="" className="h-36 w-full object-cover" />
              <div className="p-5">
                <span className="badge-gold">{item.type === "tour" ? t.nav.tours : item.type === "hotel" ? t.nav.hotels : t.nav.packages}</span>
                <h3 className="mt-2 text-base font-bold leading-snug text-navy">{pick(item.name, lang)}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold text-slate-soft"><MapPin size={12} className="text-gold-3" /> {item.qtyLabel}</p>
                <div className="mt-3 flex flex-wrap gap-3 border-y border-navy/8 py-3 text-[11px] font-semibold text-slate-soft">
                  <span className="inline-flex items-center gap-1"><CalendarDays size={12} className="text-gold-3" /> {item.start}{item.end ? ` → ${item.end}` : ""}</span>
                  <span className="inline-flex items-center gap-1"><Users size={12} className="text-gold-3" /> {adults + children} {t.common.guests}</span>
                </div>
                <div className="mt-3 space-y-1.5 text-[12px] text-slate-soft">
                  <div className="flex justify-between"><span>{item.type === "hotel" ? `${t.common.perNight} × ${item.nights}` : t.checkout.itemTotal}</span><Price usd={price.subtotal - price.extrasTotal} className="font-semibold text-navy" /></div>
                  {price.extrasTotal > 0 && <div className="flex justify-between"><span>{t.checkout.extrasTitle}</span><Price usd={price.extrasTotal} className="font-semibold text-navy" /></div>}
                  {price.discount > 0 && <div className="flex justify-between text-emerald-700"><span>{t.checkout.discount}</span><span>−<Price usd={price.discount} /></span></div>}
                  <div className="flex justify-between"><span>{t.checkout.taxes}</span><Price usd={price.taxes + price.service} className="font-semibold text-navy" /></div>
                  <div className="flex items-baseline justify-between border-t border-navy/8 pt-2 text-sm font-bold text-navy"><span>{t.checkout.total}</span><Price usd={price.total} className="text-xl" /></div>
                  <p className="text-[10px] leading-4 text-slate-soft/70">{t.checkout.taxesNote}</p>
                </div>
                <div className="mt-3 flex items-center gap-3 text-[10px] font-semibold text-slate-soft">
                  <span className="inline-flex items-center gap-1"><ShieldCheck size={12} className="text-emerald-600" /> {t.common.secure}</span>
                  <span className="inline-flex items-center gap-1"><Info size={12} className="text-gold-3" /> {t.common.demo}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
