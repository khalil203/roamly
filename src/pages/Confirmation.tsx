import { Link, useParams } from "react-router-dom";
import { CalendarDays, Check, CheckCircle2, Clock, Download, Mail, MapPin, Printer, ShieldCheck, Users, XCircle } from "lucide-react";
import { useApp } from "../store/AppContext";
import { pick, Price, EmptyState, Rating } from "../components/ui";

export default function Confirmation() {
  const { ref } = useParams();
  const { t, lang, bookings, notify } = useApp();
  const booking = bookings.find((b) => b.ref === ref);

  if (!booking) {
    return <div className="container-x py-24"><EmptyState title={t.confirmation.notFound} action={<Link to="/account" className="btn-navy">{t.account.bookings}</Link>} /></div>;
  }

  const pending = booking.status === "awaiting" || booking.status === "pending";
  const cancelled = booking.status === "cancelled" || booking.status === "refunded";

  const download = () => {
    const lines = [
      "ROAMLY — Booking confirmation (demo)", "=".repeat(44),
      `${t.confirmation.reference}: ${booking.ref}`,
      `${t.confirmation.status}: ${t.status[booking.status]}`,
      `${t.confirmation.lead}: ${booking.leadName} (${booking.email})`,
      `${t.confirmation.date}: ${booking.startDate} → ${booking.endDate}`,
      `${t.confirmation.guests}: ${booking.guests}`,
      `${t.confirmation.total}: ${booking.total.toFixed(2)} ${booking.currency}`,
      `${t.confirmation.method}: ${booking.payment.method}`,
      `${t.payment.transaction}: ${booking.payment.reference}`,
      "", t.common.demoNotice
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url; a.download = `${booking.ref}.txt`; a.click();
    URL.revokeObjectURL(url);
    notify(t.common.download + " ✓", "success");
  };

  const ics = () => {
    const body = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ROAMLY//EN", "BEGIN:VEVENT",
      `UID:${booking.ref}@roamly.travel`, `DTSTART;VALUE=DATE:${booking.startDate.replace(/-/g, "")}`,
      `DTEND;VALUE=DATE:${booking.endDate.replace(/-/g, "")}`,
      `SUMMARY:${pick(booking.itemName, "en")} — ROAMLY`, "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url; a.download = `${booking.ref}.ics`; a.click();
    URL.revokeObjectURL(url);
    notify(t.common.download + " ✓", "success");
  };

  return (
    <div className="bg-ivory">
      <section className="bg-navy py-12 sm:py-16">
        <div className="container-x max-w-3xl text-center">
          <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${cancelled ? "bg-red-500/20 text-red-300" : pending ? "bg-gold/20 text-gold" : "bg-emerald-500/20 text-emerald-300"}`}>
            {cancelled ? <XCircle size={32} /> : pending ? <Clock size={32} /> : <CheckCircle2 size={32} />}
          </span>
          <p className="mt-5 eyebrow justify-center text-gold-2">{pending ? t.confirmation.pendingTitle : t.confirmation.kicker}</p>
          <h1 className="text-balance text-2xl font-extrabold text-white sm:text-4xl">
            {pending ? t.confirmation.pendingText : t.confirmation.title.replace("{dest}", pick(booking.itemName, lang))}
          </h1>
          <p className="mt-3 text-sm text-white/55">{pending ? "" : t.confirmation.subtitle}</p>
          <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 backdrop-blur">
            <span className="text-[10px] font-bold uppercase tracking-wide text-white/40">{t.confirmation.reference}</span>
            <span className="text-lg font-extrabold tracking-wider text-gold">{booking.ref}</span>
            <button type="button" onClick={() => { navigator.clipboard.writeText(booking.ref); notify(t.common.copiedCode, "info"); }} className="text-[10px] font-bold text-white/50 hover:text-white">{t.common.copied}</button>
          </div>
        </div>
      </section>

      <section className="container-x -mt-6 pb-14">
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="card overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              <img src={booking.image} alt="" className="h-44 w-full object-cover sm:h-auto sm:w-56" />
              <div className="flex-1 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={booking.status === "confirmed" ? "badge-green" : booking.status === "awaiting" || booking.status === "pending" ? "badge-amber" : "badge-red"}>{t.status[booking.status]}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.confirmation.bookingSummary}</span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-navy">{pick(booking.itemName, lang)}</h2>
                <div className="mt-3 grid gap-2 text-[12px] font-semibold text-slate-soft sm:grid-cols-2">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} className="text-gold-3" /> {booking.startDate} → {booking.endDate}</span>
                  <span className="inline-flex items-center gap-1.5"><Users size={13} className="text-gold-3" /> {t.account.bookingFor.replace("{n}", String(booking.guests))}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-gold-3" /> {booking.country}</span>
                  <span className="inline-flex items-center gap-1.5"><ShieldCheck size={13} className="text-gold-3" /> {booking.payment.method}</span>
                </div>
                <div className="mt-4 flex items-baseline justify-between border-t border-navy/8 pt-3">
                  <span className="text-sm font-bold text-navy">{t.confirmation.total}</span>
                  <Price usd={booking.total} className="text-xl text-navy" />
                </div>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-bold text-navy">{t.confirmation.lead}</h3>
            <div className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
              <p className="flex justify-between gap-2"><span className="text-slate-soft">{t.confirmation.lead}</span><span className="font-semibold text-navy">{booking.leadName}</span></p>
              <p className="flex justify-between gap-2"><span className="text-slate-soft">{t.common.email}</span><span className="truncate font-semibold text-navy">{booking.email}</span></p>
              <p className="flex justify-between gap-2"><span className="text-slate-soft">{t.common.phone}</span><span className="font-semibold text-navy">{booking.phone}</span></p>
              <p className="flex justify-between gap-2"><span className="text-slate-soft">{t.payment.transaction}</span><span className="font-semibold text-navy">{booking.payment.reference}</span></p>
            </div>
            {booking.requests && <p className="mt-3 rounded-xl bg-ivory p-3 text-[12px] text-slate-soft">{booking.requests}</p>}
            <p className="mt-3 flex items-center gap-2 text-[11px] text-slate-soft"><Mail size={13} className="text-gold-3" /> {t.confirmation.emailNote.replace("{email}", booking.email)}</p>
          </div>

          <div className="card flex flex-wrap items-center gap-2 p-4">
            {pending && <Link to={`/payment/${booking.ref}`} className="btn-gold btn-sm">{t.confirmation.payNow}</Link>}
            <button type="button" onClick={download} className="btn-outline btn-sm"><Download size={14} /> {t.confirmation.download}</button>
            <button type="button" onClick={() => window.print()} className="btn-outline btn-sm"><Printer size={14} /> {t.common.print}</button>
            <button type="button" onClick={ics} className="btn-outline btn-sm"><CalendarDays size={14} /> {t.confirmation.addToCalendar}</button>
            <Link to="/account?tab=bookings" className="btn-navy btn-sm ms-auto">{t.confirmation.viewTrips}</Link>
          </div>

          <div className="card p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Check size={18} /></span>
              <div>
                <p className="text-sm font-bold text-navy">{t.confirmation.thanks}</p>
                <p className="mt-1 text-[12px] leading-5 text-slate-soft">{t.confirmation.supportNote}</p>
              </div>
              <div className="ms-auto hidden sm:block"><Rating value={4.9} count={12400} /></div>
            </div>
          </div>
          <p className="text-center text-[11px] text-slate-soft/70">{t.common.demoNotice}</p>
        </div>
      </section>
    </div>
  );
}
