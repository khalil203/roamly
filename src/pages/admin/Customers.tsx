import { useMemo, useState } from "react";
import { Ban, CheckCircle2, Search, Users } from "lucide-react";
import { AdminHeader } from "./AdminLayout";
import { Price } from "../../components/ui";
import { customers as seed } from "../../data/misc";
import { useApp } from "../../store/AppContext";

export default function Customers() {
  const { t, notify } = useApp();
  const [q, setQ] = useState("");
  const [blocked, setBlocked] = useState<Record<string, boolean>>({});
  const [page, setPage] = useState(0);
  const per = 8;

  const list = useMemo(() => seed.filter((c) => {
    const blockedNow = blocked[c.id] ?? c.status === "blocked";
    const hay = `${c.name} ${c.email} ${c.country}`.toLowerCase();
    return (!q || hay.includes(q.toLowerCase())) && blockedNow === (c.status === "blocked");
  }), [q, blocked]);

  const pages = Math.max(1, Math.ceil(list.length / per));
  const rows = list.slice(page * per, page * per + per);
  const activeCount = seed.filter((c) => !(blocked[c.id] ?? c.status === "blocked")).length;
  const totalSpent = seed.reduce((s, c) => s + c.spent, 0);

  return (
    <div>
      <AdminHeader title={t.admin.customers} sub={`${seed.length} ${t.common.results}`} />
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[
          { label: t.admin.customers, value: seed.length, icon: Users },
          { label: t.admin.active, value: activeCount, icon: CheckCircle2 },
          { label: t.admin.spent, value: <Price usd={totalSpent} />, icon: Users }
        ].map((x, i) => (
          <div key={i} className="flex items-center gap-3 rounded-2xl border border-navy/8 bg-white p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold-3"><x.icon size={18} /></span>
            <div><p className="text-lg font-extrabold text-navy">{x.value}</p><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{x.label}</p></div>
          </div>
        ))}
      </div>

      <div className="mb-4 flex items-center rounded-xl border border-navy/10 bg-white px-3">
        <Search size={15} className="text-navy/40" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t.admin.search} className="w-full bg-transparent px-2 py-2.5 text-sm outline-none" />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-navy/8 bg-white">
        <table className="w-full min-w-[720px] text-[12px]">
          <thead><tr className="border-b border-navy/8 bg-ivory/60 text-[10px] uppercase tracking-wide text-slate-soft">
            <th className="px-4 py-3 text-start font-bold">{t.admin.staffName}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.email}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.customerSince}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.bookingsCount}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.spent}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.status}</th>
            <th className="px-4 py-3 text-end font-bold">{t.admin.actions}</th>
          </tr></thead>
          <tbody>
            {rows.map((c) => {
              const isBlocked = blocked[c.id] ?? c.status === "blocked";
              return (
                <tr key={c.id} className="border-b border-navy/5 last:border-0 hover:bg-ivory/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-navy" style={{ background: c.avatarColor }}>{c.name.charAt(0)}</span>
                      <div><p className="font-semibold text-navy">{c.name}</p><p className="text-[10px] text-slate-soft">{c.country}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-soft">{c.email}</td>
                  <td className="px-4 py-3 text-slate-soft">{c.joined}</td>
                  <td className="px-4 py-3 font-semibold text-navy">{c.bookings}</td>
                  <td className="px-4 py-3 font-bold text-navy"><Price usd={c.spent} /></td>
                  <td className="px-4 py-3"><span className={isBlocked ? "badge-red" : "badge-green"}>{isBlocked ? t.admin.blocked : t.admin.active}</span></td>
                  <td className="px-4 py-3 text-end">
                    <button type="button" onClick={() => { setBlocked((b) => ({ ...b, [c.id]: !isBlocked })); notify(isBlocked ? t.admin.updated : t.admin.updated, "info"); }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-bold ${isBlocked ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
                      {isBlocked ? <CheckCircle2 size={12} /> : <Ban size={12} />} {isBlocked ? t.admin.unblock : t.admin.block}
                    </button>
                  </td>
                </tr>
              );
            })}
            {!rows.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-slate-soft">{t.admin.noResults}</td></tr>}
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
