import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays, CreditCard, TrendingUp, Users, Wallet, XCircle, Clock } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import { Price, pick } from "../../components/ui";
import { tours } from "../../data/tours";
import { destinations } from "../../data/destinations";
import { customers } from "../../data/misc";

const statusClasses: Record<string, string> = {
  confirmed: "badge-green", completed: "badge-green", pending: "badge-amber", awaiting: "badge-amber",
  cancelled: "badge-red", refunded: "badge-red"
};

export default function Dashboard() {
  const { t, lang, bookings } = useApp();

  const stats = useMemo(() => {
    const valid = bookings.filter((b) => !["cancelled", "refunded"].includes(b.status));
    const revenue = valid.reduce((s, b) => s + b.total, 0);
    return {
      revenue,
      total: bookings.length,
      pending: bookings.filter((b) => b.status === "pending" || b.status === "awaiting").length,
      cancelled: bookings.filter((b) => b.status === "cancelled" || b.status === "refunded").length,
      avg: valid.length ? revenue / valid.length : 0
    };
  }, [bookings]);

  const monthly = useMemo(() => {
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(2026, 11 - 5 + i, 1);
      return { key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleDateString(lang === "ar" ? "ar-AE-u-nu-latn" : lang === "fr" ? "fr-FR" : "en-US", { month: "short" }), value: 0 };
    });
    for (const b of bookings) {
      if (["cancelled", "refunded"].includes(b.status)) continue;
      const d = new Date(b.createdAt);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      const row = months.find((m) => m.key === key);
      if (row) row.value += b.total;
    }
    const max = Math.max(...months.map((m) => m.value), 1);
    return { rows: months, max };
  }, [bookings, lang]);

  const topDests = useMemo(() => {
    const counts = new Map<string, { name: string; count: number }>();
    for (const b of bookings) {
      const tour = tours.find((x) => x.slug === b.itemId);
      const destId = tour?.destinationId;
      const dest = destinations.find((d) => d.id === destId);
      const key = dest?.id || "other";
      const name = dest ? pick(dest.name, lang) : t.nav.packages;
      counts.set(key, { name, count: (counts.get(key)?.count || 0) + 1 });
    }
    return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 5);
  }, [bookings, lang, t]);

  const bestSellers = useMemo(() => {
    const counts = new Map<string, { name: string; count: number; total: number }>();
    for (const b of bookings) {
      const name = pick(b.itemName, lang);
      const row = counts.get(name) || { name, count: 0, total: 0 };
      row.count += 1; row.total += b.total;
      counts.set(name, row);
    }
    return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 4);
  }, [bookings, lang]);

  const recent = bookings.slice(0, 7);
  const statusCounts = ["confirmed", "pending", "awaiting", "completed", "cancelled", "refunded"].map((s) => ({
    key: s, label: t.status[s as keyof typeof t.status], count: bookings.filter((b) => b.status === s).length
  }));
  const maxDest = Math.max(...topDests.map((d) => d.count), 1);

  const prev = monthly.rows[4].value;
  const growth = prev > 500 ? Math.round(((monthly.rows[5].value - prev) / prev) * 100) : null;
  const kpis = [
    { icon: Wallet, label: t.admin.revenue, value: <Price usd={stats.revenue} />, note: growth === null ? "—" : `${growth >= 0 ? "+" : ""}${growth}%`, up: growth !== null && growth >= 0 },
    { icon: CalendarDays, label: t.admin.totalBookings, value: stats.total, note: t.admin.last30, up: true },
    { icon: Users, label: t.admin.customersCount, value: customers.length, note: t.admin.newThisMonth, up: true },
    { icon: Clock, label: t.admin.pendingBookings, value: stats.pending, note: t.admin.allStatuses, up: false }
  ];

  return (
    <div>
      <AdminHeader title={t.admin.overview} sub={t.admin.overviewSub}
        action={<Link to="/admin/reports" className="btn-navy btn-sm">{t.admin.reports} <ArrowUpRight size={14} className="rtl:-scale-x-100" /></Link>} />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k, i) => (
          <div key={i} className="rounded-2xl border border-navy/8 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold-3"><k.icon size={18} /></span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${k.up ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{k.note}</span>
            </div>
            <p className="mt-3 text-2xl font-extrabold text-navy">{k.value}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-soft">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-navy/8 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-navy">{t.admin.revenueOverview}</h2>
              <p className="text-[11px] text-slate-soft">{t.admin.last30}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600"><TrendingUp size={13} /> {t.admin.monthlyGrowth}</span>
          </div>
          <div className="flex h-48 items-end justify-between gap-2">
            {monthly.rows.map((m) => (
              <div key={m.key} className="group flex flex-1 flex-col items-center gap-2">
                <div className="relative flex w-full items-end" style={{ height: 150 }}>
                  <div className="w-full rounded-t-lg bg-gold/70 transition group-hover:bg-gold" style={{ height: `${Math.max(4, (m.value / monthly.max) * 150)}px` }}>
                    <span className="absolute -top-6 start-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-navy px-1.5 py-0.5 text-[9px] font-bold text-white group-hover:block">
                      <Price usd={m.value} />
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-slate-soft">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-navy/8 bg-white p-5">
          <h2 className="text-base font-bold text-navy">{t.admin.bookingsByStatus}</h2>
          <div className="mt-4 space-y-3">
            {statusCounts.map((s) => {
              const pct = Math.round((s.count / Math.max(1, bookings.length)) * 100);
              return (
                <div key={s.key}>
                  <div className="mb-1 flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-slate-soft">{s.label}</span><span className="text-navy">{s.count} · {pct}%</span>
                  </div>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-mist">
                    <span className={`block h-full rounded-full ${["cancelled", "refunded"].includes(s.key) ? "bg-red-400" : s.key === "confirmed" || s.key === "completed" ? "bg-emerald-500" : "bg-gold"}`} style={{ width: `${pct}%` }} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-navy/8 bg-white p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-navy">{t.admin.recentBookings}</h2>
            <Link to="/admin/bookings" className="text-[11px] font-bold text-gold-3 hover:underline">{t.admin.view} →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-start text-[12px]">
              <thead><tr className="border-b border-navy/8 text-[10px] uppercase tracking-wide text-slate-soft">
                <th className="pb-2 text-start font-bold">{t.admin.guest}</th><th className="pb-2 text-start font-bold">{t.admin.item}</th>
                <th className="pb-2 text-start font-bold">{t.admin.date}</th><th className="pb-2 text-start font-bold">{t.admin.status}</th>
                <th className="pb-2 text-end font-bold">{t.admin.total}</th>
              </tr></thead>
              <tbody>
                {recent.map((b) => (
                  <tr key={b.ref} className="border-b border-navy/5 last:border-0">
                    <td className="py-2.5"><p className="font-bold text-navy">{b.leadName}</p><p className="text-[10px] text-slate-soft">{b.ref}</p></td>
                    <td className="max-w-[160px] truncate py-2.5 text-slate-soft">{pick(b.itemName, lang)}</td>
                    <td className="py-2.5 text-slate-soft">{b.startDate}</td>
                    <td className="py-2.5"><span className={statusClasses[b.status]}>{t.status[b.status]}</span></td>
                    <td className="py-2.5 text-end font-bold text-navy"><Price usd={b.total} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-navy/8 bg-white p-5">
            <h2 className="mb-3 text-base font-bold text-navy">{t.admin.popularDestinations}</h2>
            <div className="space-y-2.5">
              {topDests.map((d) => (
                <div key={d.name}>
                  <div className="mb-1 flex justify-between text-[11px] font-semibold"><span className="text-slate-soft">{d.name}</span><span className="text-navy">{d.count}</span></div>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-mist"><span className="block h-full rounded-full bg-gold" style={{ width: `${(d.count / maxDest) * 100}%` }} /></span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-navy/8 bg-white p-5">
            <h2 className="mb-3 text-base font-bold text-navy">{t.admin.bestSellers}</h2>
            <div className="space-y-2">
              {bestSellers.map((b, i) => (
                <div key={b.name} className="flex items-center gap-2.5 text-[11px]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-ivory font-bold text-navy">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate font-semibold text-slate-soft">{b.name}</span>
                  <span className="font-bold text-navy">{b.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { icon: XCircle, label: t.admin.cancelledBookings, value: stats.cancelled, tone: "text-red-500 bg-red-50" },
          { icon: CreditCard, label: t.admin.paymentMethods, value: "4", tone: "text-gold-3 bg-gold/10" },
          { icon: Wallet, label: t.admin.conversion, value: "3.8%", tone: "text-emerald-600 bg-emerald-50" }
        ].map((x, i) => (
          <div key={i} className="flex items-center gap-3 rounded-2xl border border-navy/8 bg-white p-4">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${x.tone}`}><x.icon size={18} /></span>
            <div><p className="text-lg font-extrabold text-navy">{x.value}</p><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{x.label}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
