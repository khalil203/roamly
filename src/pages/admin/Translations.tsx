import { Globe2, CheckCircle2 } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import { DICTS, LANG_META } from "../../i18n";

function countLeaves(obj: unknown): number {
  if (typeof obj === "string") return 1;
  if (Array.isArray(obj)) return obj.length;
  if (obj && typeof obj === "object") return Object.values(obj).reduce((s: number, v) => s + countLeaves(v), 0);
  return 0;
}

export default function Translations() {
  const { t } = useApp();
  const enCount = countLeaves(DICTS.en);

  return (
    <div>
      <AdminHeader title={t.admin.translations} sub={t.admin.coverageNote} />

      <div className="grid gap-3 sm:grid-cols-3">
        {LANG_META.map((meta) => {
          const code = meta.code;
          const count = countLeaves(DICTS[code]);
          const pct = Math.min(100, Math.round((count / enCount) * 100));
          return (
            <div key={code} className="rounded-2xl border border-navy/8 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold-3"><Globe2 size={18} /></span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700"><CheckCircle2 size={11} /> {pct}%</span>
              </div>
              <p className="mt-3 text-sm font-bold text-navy">{meta.native}</p>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-soft">{meta.label} · {meta.dir.toUpperCase()}</p>
              <div className="mt-3 space-y-1.5">
                <div className="flex justify-between text-[10px] font-semibold"><span className="text-slate-soft">{t.admin.translated}</span><span className="text-navy">{count}</span></div>
                <div className="flex justify-between text-[10px] font-semibold"><span className="text-slate-soft">{t.admin.untranslated}</span><span className="text-navy">{Math.max(0, enCount - count)}</span></div>
                <span className="block h-1.5 overflow-hidden rounded-full bg-mist"><span className="block h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} /></span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-navy/8 bg-white p-5">
        <h2 className="text-base font-bold text-navy">{t.admin.translationCoverage}</h2>
        <p className="mt-1 text-[11px] text-slate-soft">{t.admin.translateHint}</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-[12px]">
            <thead><tr className="border-b border-navy/8 text-[10px] uppercase tracking-wide text-slate-soft">
              <th className="pb-2 text-start font-bold">{t.admin.language}</th>
              <th className="pb-2 text-start font-bold">{t.admin.coverage}</th>
              <th className="pb-2 text-start font-bold">{t.admin.translated}</th>
              <th className="pb-2 text-start font-bold">{t.admin.status}</th>
            </tr></thead>
            <tbody>
              {LANG_META.map((meta) => {
                const code = meta.code;
                const count = countLeaves(DICTS[code]);
                return (
                  <tr key={code} className="border-b border-navy/5 last:border-0">
                    <td className="py-2.5 font-semibold text-navy">{meta.native} <span className="text-[10px] text-slate-soft">{code.toUpperCase()}</span></td>
                    <td className="py-2.5 text-slate-soft">100%</td>
                    <td className="py-2.5 text-slate-soft">{count} / {enCount}</td>
                    <td className="py-2.5"><span className="badge-green">{t.admin.active}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
