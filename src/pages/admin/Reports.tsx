import { useMemo } from "react";
import { Download, FileSpreadsheet } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import { Price, pick } from "../../components/ui";
import { tours } from "../../data/tours";
import type { BookingStatus } from "../../types";

export default function Reports() {
  const { t, bookings, notify } = useApp();

  const monthly = useMemo(() => {
    const rows = Array.from({ length: 12 }, (_, i) => ({ m: i, label: (t.months as string[])[i], value: 0, count: 0 }));
    for (const b of bookings) {
      if (["cancelled", "refunded"].includes(b.status)) continue;
      const d = new Date(b.createdAt || b.startDate);
      const row = rows[d.getMonth()];
      if (row) { row.value += b.total; row.count += 1; }
    }
    return { rows, max: Math.max(...rows.map((r) => r.value), 1), total: rows.reduce((s, r) => s + r.value, 0) };
  }, [bookings, t.months]);

  const byCategory = useMemo(() => {
    const map = new Map<string, { count: number; revenue: number }>();
    for (const b of bookings) {
      if (["cancelled", "refunded"].includes(b.status)) continue;
      const cat = tours.find((x) => x.slug === b.itemId)?.category || "culture";
      const row = map.get(cat) || { count: 0, revenue: 0 };
      row.count += 1; row.revenue += b.total;
      map.set(cat, row);
    }
    return [...map.entries()].sort((a, b) => b[1].revenue - a[1].revenue).map(([cat, v]) => ({ cat, ...v }));
  }, [bookings]);

  const byStatus = useMemo(() => {
    const list: BookingStatus[] = ["pending", "awaiting", "confirmed", "completed", "cancelled", "refunded"];
    return list.map((s) => ({ s, count: bookings.filter((b) => b.status === s).length }));
  }, [bookings]);

  const exportCsv = () => {
    const header = ["ref", "lead", "item", "start", "status", "total", "currency"];
    const csv = [header, ...bookings.map((b) => [b.ref, b.leadName, pick(b.itemName, "en"), b.startDate, b.status, b.total, b.currency])]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "roamly-report.csv"; a.click(); URL.revokeObjectURL(url);
    notify(t.admin.exportDone, "success");
  };

  const maxCat = Math.max(...byCategory.map((c) => c.revenue), 1);

  return (
    <div>
      <AdminHeader title={t.admin.reports} sub={t.admin.overviewSub}
        action={<button type="button" onClick={exportCsv} className="btn-navy btn-sm"><Download size={14} /> {t.admin.downloadCsv}</button>} />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-navy p-5 text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">{t.admin.revenue}</p>
          <p className="mt-1 text-2xl font-extrabold"><Price usd={monthly.total} /></p>
        </div>
        <div className="rounded-2xl border border-navy/8 bg-white p-5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.admin.totalBookings}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy">{bookings.length}</p>
        </div>
        <div className="rounded-2xl border border-navy/8 bg-white p-5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-slate-soft">{t.admin.conversion}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy">3.8%</p>
        </div>
      </div>

      <div className="rounded-2xl border border-navy/8 bg-white p-5">
        <h2 className="mb-5 text-base font-bold text-navy">{t.admin.revenueByMonth}</h2>
        <div className="flex h-56 items-end gap-1.5">
          {monthly.rows.map((r) => (
            <div key={r.m} className="group flex flex-1 flex-col items-center gap-1.5">
              <div className="relative flex w-full items-end" style={{ height: 200 }}>
                <div className="w-full rounded-t bg-gold/70 transition group-hover:bg-gold" style={{ height: `${Math.max(3, (r.value / monthly.max) * 200)}px` }} />
              </div>
              <span className="text-[9px] font-semibold text-slate-soft">{r.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-navy/8 bg-white p-5">
          <h2 className="mb-4 text-base font-bold text-navy">{t.admin.categoryPerformance}</h2>
          <div className="space-y-3">
            {byCategory.map((c) => (
              <div key={c.cat}>
                <div className="mb-1 flex justify-between text-[11px] font-semibold"><span className="text-slate-soft">{(t.categories as Record<string, string>)[c.cat]}</span><span className="text-navy">{c.count} · <Price usd={c.revenue} /></span></div>
                <span className="block h-2 overflow-hidden rounded-full bg-mist"><span className="block h-full rounded-full bg-gold" style={{ width: `${(c.revenue / maxCat) * 100}%` }} /></span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-navy/8 bg-white p-5">
          <h2 className="mb-4 text-base font-bold text-navy">{t.admin.bookingsByStatus}</h2>
          <div className="space-y-2">
            {byStatus.map((s) => (
              <div key={s.s} className="flex items-center justify-between rounded-xl bg-ivory px-3 py-2 text-[12px]">
                <span className="font-semibold text-slate-soft">{t.status[s.s]}</span>
                <span className="font-bold text-navy">{s.count}</span>
              </div>
            ))}
          </div>
          <button type="button" onClick={exportCsv} className="btn-outline btn-sm mt-4 w-full"><FileSpreadsheet size={13} /> {t.admin.downloadCsv}</button>
        </div>
      </div>
    </div>
  );
}
