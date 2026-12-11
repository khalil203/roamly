import { Link, useParams } from "react-router-dom";
import { Check, Clock, CreditCard, RefreshCcw, ShieldCheck } from "lucide-react";
import { useApp } from "../store/AppContext";
import { pick, Price, EmptyState } from "../components/ui";

export default function Payment() {
  const { ref } = useParams();
  const { t, lang, bookings, updateBooking, notify } = useApp();
  const booking = bookings.find((b) => b.ref === ref);

  if (!booking) {
    return <div className="container-x py-24"><EmptyState title={t.common.noResults} action={<Link to="/account" className="btn-navy">{t.account.bookings}</Link>} /></div>;
  }

  const paid = booking.payment.status === "paid";
  const refunded = booking.payment.status === "refunded";

  const complete = () => {
    updateBooking(booking.ref, {
      status: "confirmed",
      payment: { ...booking.payment, status: "paid", date: new Date().toISOString().slice(0, 10) }
    });
    notify(t.payment.paidNote, "success");
  };

  const steps = [
    { label: t.payment.created, done: true },
    { label: t.payment.authorized, done: paid || refunded },
    { label: t.payment.captured, done: paid || refunded },
    { label: t.payment.completed, done: booking.status === "completed" }
  ];

  return (
    <div className="container-x py-10 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">{t.payment.title}</h1>
        <p className="mt-1 text-sm text-slate-soft">{t.payment.subtitle}</p>

        <div className="mt-6 card p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 items-center justify-center rounded-full ${paid ? "bg-emerald-50 text-emerald-600" : refunded ? "bg-red-50 text-red-600" : "bg-gold/15 text-gold-3"}`}>
                {paid ? <Check size={20} /> : refunded ? <RefreshCcw size={20} /> : <Clock size={20} />}
              </span>
              <div>
                <p className="text-sm font-bold text-navy">{booking.payment.method}</p>
                <p className="text-[11px] text-slate-soft">{booking.payment.reference}</p>
              </div>
            </div>
            <span className={paid ? "badge-green" : refunded ? "badge-red" : "badge-amber"}>{paid ? t.payment.paid : refunded ? t.payment.refunded : t.payment.pending}</span>
          </div>

          <div className="mt-5 grid gap-2 border-y border-navy/8 py-4 text-[13px]">
            <p className="flex justify-between"><span className="text-slate-soft">{t.payment.amount}</span><Price usd={booking.payment.amount} className="font-bold text-navy" /></p>
            <p className="flex justify-between"><span className="text-slate-soft">{t.payment.date}</span><span className="font-semibold text-navy">{booking.payment.date}</span></p>
            <p className="flex justify-between"><span className="text-slate-soft">{t.payment.booking}</span><Link to={`/confirmation/${booking.ref}`} className="font-bold text-gold-3 hover:underline">{booking.ref}</Link></p>
            <p className="flex justify-between"><span className="text-slate-soft">{t.checkout.itemTotal}</span><span className="font-semibold text-navy">{pick(booking.itemName, lang)}</span></p>
          </div>

          <div className="mt-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-wide text-slate-soft">{t.payment.timeline}</p>
            <div className="flex items-center">
              {steps.map((s, i) => (
                <div key={i} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full ${s.done ? "bg-emerald-600 text-white" : "bg-mist text-navy/30"}`}>
                      {s.done ? <Check size={13} /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                    </span>
                    <span className={`mt-1.5 max-w-16 text-center text-[9px] font-semibold ${s.done ? "text-navy" : "text-slate-soft/60"}`}>{s.label}</span>
                  </div>
                  {i < steps.length - 1 && <span className={`mx-1 mb-4 h-0.5 flex-1 ${steps[i + 1].done ? "bg-emerald-600" : "bg-mist"}`} />}
                </div>
              ))}
            </div>
          </div>

          <p className={`mt-5 rounded-xl p-3 text-[11px] leading-5 ${paid ? "bg-emerald-50 text-emerald-900" : refunded ? "bg-red-50 text-red-900" : "bg-gold/10 text-gold-3"}`}>
            {paid ? t.payment.paidNote : refunded ? t.payment.refundNote : t.payment.pendingNote}
          </p>

          {!paid && !refunded && (
            <button type="button" onClick={complete} className="btn-gold mt-4 w-full"><CreditCard size={15} /> {t.confirmation.payNow}</button>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link to={`/confirmation/${booking.ref}`} className="btn-navy btn-sm">{t.payment.backToBooking}</Link>
          <Link to="/account?tab=bookings" className="btn-outline btn-sm">{t.payment.viewTrips}</Link>
          <span className="ms-auto inline-flex items-center gap-1.5 text-[10px] font-semibold text-slate-soft"><ShieldCheck size={13} className="text-emerald-600" /> {t.common.secure}</span>
        </div>
      </div>
    </div>
  );
}
