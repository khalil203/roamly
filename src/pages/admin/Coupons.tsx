import { useState } from "react";
import { Pencil, Plus, Ticket, Trash2, X } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import type { Coupon } from "../../types";

function blank(): Coupon {
  return { code: "", percent: 10, active: true, uses: 0, maxUses: 100, minSpend: 0, expires: "2027-12-31" };
}

export default function Coupons() {
  const { t, coupons, saveCoupon, removeCoupon, notify } = useApp();
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [isNew, setIsNew] = useState(false);

  const save = () => {
    if (!editing || !editing.code.trim()) return;
    saveCoupon({ ...editing, code: editing.code.trim().toUpperCase() });
    notify(isNew ? t.admin.created : t.admin.updated);
    setEditing(null);
  };

  return (
    <div>
      <AdminHeader title={t.admin.coupons} sub={`${coupons.length} ${t.common.results}`}
        action={<button type="button" onClick={() => { setEditing(blank()); setIsNew(true); }} className="btn-gold btn-sm"><Plus size={14} /> {t.admin.addCoupon}</button>} />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[
          { label: t.admin.active, value: coupons.filter((c) => c.active).length },
          { label: t.admin.uses, value: coupons.reduce((s, c) => s + c.uses, 0) },
          { label: t.admin.percent, value: `${Math.round(coupons.reduce((s, c) => s + c.percent, 0) / Math.max(1, coupons.length))}%` }
        ].map((x, i) => (
          <div key={i} className="rounded-2xl border border-navy/8 bg-white p-4">
            <p className="text-lg font-extrabold text-navy">{x.value}</p>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{x.label}</p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-navy/8 bg-white">
        <table className="w-full min-w-[760px] text-[12px]">
          <thead><tr className="border-b border-navy/8 bg-ivory/60 text-[10px] uppercase tracking-wide text-slate-soft">
            <th className="px-4 py-3 text-start font-bold">{t.admin.couponCode}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.percent}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.uses}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.minSpend}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.expires}</th>
            <th className="px-4 py-3 text-start font-bold">{t.admin.status}</th>
            <th className="px-4 py-3 text-end font-bold">{t.admin.actions}</th>
          </tr></thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.code} className="border-b border-navy/5 last:border-0 hover:bg-ivory/40">
                <td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 font-mono font-bold text-navy"><Ticket size={13} className="text-gold-3" /> {c.code}</span></td>
                <td className="px-4 py-3 font-bold text-navy">{c.percent}%</td>
                <td className="px-4 py-3 text-slate-soft">{c.uses} / {c.maxUses}</td>
                <td className="px-4 py-3 text-slate-soft">${c.minSpend}</td>
                <td className="px-4 py-3 text-slate-soft">{c.expires}</td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => { saveCoupon({ ...c, active: !c.active }); notify(t.admin.updated); }}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${c.active ? "bg-emerald-50 text-emerald-700" : "bg-navy/5 text-navy/50"}`}>
                    {c.active ? t.admin.active : t.admin.inactive}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button type="button" onClick={() => { setEditing({ ...c }); setIsNew(false); }} className="flex h-7 w-7 items-center justify-center rounded-lg bg-ivory text-navy"><Pencil size={13} /></button>
                    <button type="button" onClick={() => { if (window.confirm(t.admin.confirmDelete)) { removeCoupon(c.code); notify(t.admin.deleted, "info"); } }} className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-600"><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/50 sm:items-center sm:p-6">
          <div className="w-full max-w-md rounded-t-3xl bg-white p-5 sm:rounded-3xl sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy">{isNew ? t.admin.addCoupon : t.admin.editCoupon}</h2>
              <button type="button" onClick={() => setEditing(null)} className="text-navy/40"><X size={20} /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className="label">{t.admin.couponCode}</label>
                <input value={editing.code} disabled={!isNew} onChange={(e) => setEditing({ ...editing, code: e.target.value })} className="input font-mono uppercase disabled:opacity-60" placeholder="SUMMER25" /></div>
              <div><label className="label">{t.admin.percent}</label><input type="number" min={1} max={100} value={editing.percent} onChange={(e) => setEditing({ ...editing, percent: Number(e.target.value) })} className="input" /></div>
              <div><label className="label">{t.admin.minSpend}</label><input type="number" min={0} value={editing.minSpend} onChange={(e) => setEditing({ ...editing, minSpend: Number(e.target.value) })} className="input" /></div>
              <div><label className="label">{t.admin.maxUses}</label><input type="number" min={1} value={editing.maxUses} onChange={(e) => setEditing({ ...editing, maxUses: Number(e.target.value) })} className="input" /></div>
              <div><label className="label">{t.admin.expires}</label><input type="date" value={editing.expires} onChange={(e) => setEditing({ ...editing, expires: e.target.value })} className="input" /></div>
              <div className="sm:col-span-2"><label className="label">{t.admin.status}</label>
                <select value={editing.active ? "1" : "0"} onChange={(e) => setEditing({ ...editing, active: e.target.value === "1" })} className="input">
                  <option value="1">{t.admin.active}</option><option value="0">{t.admin.inactive}</option>
                </select></div>
            </div>
            <div className="mt-5 flex justify-end gap-2 border-t border-navy/8 pt-4">
              <button type="button" onClick={() => setEditing(null)} className="btn-ghost btn-sm">{t.common.cancel}</button>
              <button type="button" onClick={save} className="btn-gold btn-sm">{t.common.save}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
