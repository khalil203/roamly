import { useMemo } from "react";
import { CreditCard, Wallet } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import { Price, pick } from "../../components/ui";

export default function PaymentsAdmin() {
  const { t, lang, bookings } = useApp();
  const stats = useMemo(() => {
    const valid = bookings.filter((b) => !["cancelled", "refunded"].includes(b.status));
    const byMethod = new Map<string, { count: number; total: number }>();
    for (const b of valid) {
      const key = b.payment.method || "card";
      const row = byMethod.get(key) || { count: 0, total: 0 };
      row.count += 1; row.total += b.total;
      byMethod.set(key, row);
    }
    return {
      collected: valid.filter((b) => b.payment.status === "paid").reduce((s, b) => s + b.total, 0),
      outstanding: valid.filter((b) => b.payment.status !== "paid").reduce((s, b) => s + b.total, 0),
      rows: [...byMethod.entries()].sort((a, b) => b[1].total - a[1].total)
    };
  }, [bookings]);

  return (
    <div>
      <AdminHeader title={t.admin.payments} sub={t.footer.paymentNote} />
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-navy p-5 text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">{t.admin.revenue}</p>
          <p className="mt-1 text-2xl font-extrabold"><Price usd={stats.collected} /></p>
        </div>
        <div className="rounded-2xl border border-navy/8 bg-white p-5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.status.awaiting}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy"><Price usd={stats.outstanding} /></p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.rows.map(([method, v]) => (
          <div key={method} className="rounded-2xl border border-navy/8 bg-white p-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold-3"><CreditCard size={16} /></span>
            <p className="mt-3 text-sm font-bold capitalize text-navy">{method}</p>
            <p className="text-[11px] text-slate-soft">{v.count} {t.admin.totalBookings.toLowerCase()}</p>
            <p className="mt-1 font-bold text-navy"><Price usd={v.total} /></p>
          </div>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-navy/8 bg-white">
        <table className="w-full min-w-[640px] text-[12px]">
          <thead><tr className="border-b border-navy/8 bg-ivory/60 text-[10px] uppercase tracking-wide text-slate-soft">
            <th className="px-4 py-3 text-start font-bold">{t.admin.reference}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.guest}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.item}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.method}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.status}</th>
            <th className="px-4 py-3 text-end font-bold">{t.admin.amount}</th>
          </tr></thead>
          <tbody>
            {bookings.slice(0, 12).map((b) => (
              <tr key={b.ref} className="border-b border-navy/5 last:border-0 hover:bg-ivory/40">
                <td className="px-4 py-3 font-bold text-navy">{b.ref}</td>
                <td className="px-4 py-3 text-slate-soft">{b.leadName}</td>
                <td className="max-w-[180px] truncate px-4 py-3 text-slate-soft">{pick(b.itemName, lang)}</td>
                <td className="px-4 py-3 capitalize text-slate-soft">{b.payment.method}</td>
                <td className="px-4 py-3"><span className={b.payment.status === "paid" ? "badge-green" : b.payment.status === "refunded" ? "badge-red" : "badge-amber"}>{t.payment[b.payment.status]}</span></td>
                <td className="px-4 py-3 text-end font-bold text-navy"><Price usd={b.total} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-soft"><Wallet size={11} /> {t.footer.paymentNote}</p>
    </div>
  );
}
