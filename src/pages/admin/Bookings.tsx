import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Download, Search, Eye } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import { Price, pick } from "../../components/ui";
import type { BookingStatus } from "../../types";

const statuses: BookingStatus[] = ["pending", "awaiting", "confirmed", "completed", "cancelled", "refunded"];

export default function AdminBookings() {
  const { t, lang, bookings, updateBooking, notify } = useApp();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const per = 10;

  const list = useMemo(() => bookings.filter((b) => {
    if (status && b.status !== status) return false;
    if (q) {
      const hay = `${b.ref} ${b.leadName} ${b.email} ${pick(b.itemName, lang)}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  }), [bookings, status, q, lang]);

  const pages = Math.max(1, Math.ceil(list.length / per));
  const rows = list.slice(page * per, page * per + per);

  const exportCsv = () => {
    const header = ["ref", "lead", "email", "item", "start", "end", "guests", "total", "currency", "status", "payment"];
    const body = list.map((b) => [b.ref, b.leadName, b.email, pick(b.itemName, "en"), b.startDate, b.endDate, b.guests, b.total, b.currency, b.status, b.payment.status]);
    const csv = [header, ...body].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "roamly-bookings.csv"; a.click();
    URL.revokeObjectURL(url);
    notify(t.admin.exportDone, "success");
  };

  return (
    <div>
      <AdminHeader title={t.admin.bookings} sub={`${list.length} ${t.common.results}`}
        action={<button type="button" onClick={exportCsv} className="btn-navy btn-sm"><Download size={14} /> {t.admin.export}</button>} />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center rounded-xl border border-navy/10 bg-white px-3">
          <Search size={15} className="text-navy/40" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t.admin.search} className="w-full bg-transparent px-2 py-2.5 text-sm outline-none" />
        </div>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }} className="rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-sm font-semibold text-navy outline-none">
          <option value="">{t.admin.allStatuses}</option>
          {statuses.map((s) => <option key={s} value={s}>{t.status[s]}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-navy/8 bg-white">
        <table className="w-full min-w-[860px] text-[12px]">
          <thead><tr className="border-b border-navy/8 bg-ivory/60 text-[10px] uppercase tracking-wide text-slate-soft">
            <th className="px-4 py-3 text-start font-bold">{t.admin.reference}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.guest}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.item}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.date}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.total}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.status}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.payments}</th>
            <th className="px-4 py-3 text-end font-bold">{t.admin.actions}</th>
          </tr></thead>
          <tbody>
            {rows.map((b) => (
              <tr key={b.ref} className="border-b border-navy/5 last:border-0 hover:bg-ivory/40">
                <td className="px-4 py-3 font-bold text-navy">{b.ref}</td>
                <td className="px-4 py-3"><p className="font-semibold text-navy">{b.leadName}</p><p className="text-[10px] text-slate-soft">{b.email}</p></td>
                <td className="max-w-[180px] px-4 py-3"><p className="truncate text-slate-soft">{pick(b.itemName, lang)}</p><p className="text-[10px] text-slate-soft/70">{b.itemType}</p></td>
                <td className="px-4 py-3 text-slate-soft">{b.startDate}<br /><span className="text-[10px]">{b.endDate}</span></td>
                <td className="px-4 py-3 font-bold text-navy"><Price usd={b.total} /></td>
                <td className="px-4 py-3">
                  <select value={b.status} onChange={(e) => { updateBooking(b.ref, { status: e.target.value as BookingStatus }); notify(t.admin.updated); }}
                    className="rounded-lg border border-navy/10 bg-white px-2 py-1 text-[11px] font-semibold text-navy outline-none">
                    {statuses.map((s) => <option key={s} value={s}>{t.status[s]}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3"><span className={b.payment.status === "paid" ? "badge-green" : b.payment.status === "refunded" ? "badge-red" : "badge-amber"}>{t.payment[b.payment.status]}</span></td>
                <td className="px-4 py-3 text-end"><Link to={`/confirmation/${b.ref}`} className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-navy hover:bg-gold hover:text-navy"><Eye size={14} /></Link></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={8} className="px-4 py-10 text-center text-slate-soft">{t.admin.noResults}</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-slate-soft">
        <span>{t.admin.showing.replace("{n}", String(rows.length)).replace("{total}", String(list.length))}</span>
        <div className="flex gap-1">
          <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)} className="rounded-lg border border-navy/10 bg-white px-3 py-1.5 disabled:opacity-40">{t.admin.previous}</button>
          <span className="rounded-lg bg-navy px-3 py-1.5 text-white">{page + 1} / {pages}</span>
          <button type="button" disabled={page >= pages - 1} onClick={() => setPage(page + 1)} className="rounded-lg border border-navy/10 bg-white px-3 py-1.5 disabled:opacity-40">{t.admin.next}</button>
        </div>
      </div>
    </div>
  );
}
