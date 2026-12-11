import { useState } from "react";
import { Check, Star, X } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import { pick } from "../../components/ui";

export default function ReviewsAdmin() {
  const { t, lang, reviews } = useApp();
  const [state, setState] = useState<Record<string, "approved" | "rejected" | "pending">>({});
  const [tab, setTab] = useState<"pending" | "approved" | "rejected" | "all">("all");

  const filtered = reviews.filter((r) => {
    const s = state[r.id] || "approved";
    return tab === "all" || s === tab;
  });

  return (
    <div>
      <AdminHeader title={t.admin.reviews} sub={t.admin.coverageNote} />
      <div className="mb-4 flex flex-wrap gap-1.5">
        {(["all", "approved", "rejected", "pending"] as const).map((s) => (
          <button key={s} type="button" onClick={() => setTab(s)}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold capitalize ${tab === s ? "bg-navy text-white" : "bg-white text-navy/60 border border-navy/10"}`}>
            {s === "all" ? t.common.all : s === "approved" ? t.admin.approved : s === "rejected" ? t.admin.reject : t.admin.pendingReview}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((r) => {
          const s = state[r.id] || "approved";
          const tour = useAppTours(r.tourId);
          return (
            <div key={r.id} className="rounded-2xl border border-navy/8 bg-white p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-navy" style={{ background: r.avatarColor }}>{r.name.charAt(0)}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold text-navy">{r.name}</p>
                    <span className={`${s === "rejected" ? "badge-red" : s === "pending" ? "badge-amber" : "badge-green"}`}>
                      {s === "rejected" ? t.admin.reject : s === "pending" ? t.admin.pendingReview : t.admin.approved}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-soft">{r.country} · {r.date}</p>
                  <div className="mt-1 flex text-gold">{[...Array(5)].map((_, i) => <Star key={i} size={11} fill={i < r.rating ? "currentColor" : "none"} className={i < r.rating ? "" : "text-navy/20"} />)}</div>
                </div>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-soft">{r.text || pick({ en: (t.reviewQuotes as Record<string, string>)[r.quoteKey] || "", ar: (t.reviewQuotes as Record<string, string>)[r.quoteKey] || "", fr: (t.reviewQuotes as Record<string, string>)[r.quoteKey] || "" }, lang)}</p>
              <div className="mt-3 flex items-center justify-between border-t border-navy/8 pt-3">
                <span className="text-[10px] font-semibold text-slate-soft">{tour ? pick(tour.title, lang) : r.tourId}</span>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => setState((x) => ({ ...x, [r.id]: "approved" }))} className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><Check size={13} /></button>
                  <button type="button" onClick={() => setState((x) => ({ ...x, [r.id]: "rejected" }))} className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-600"><X size={13} /></button>
                </div>
              </div>
            </div>
          );
        })}
        {!filtered.length && <p className="col-span-full rounded-2xl bg-white p-10 text-center text-sm text-slate-soft">{t.admin.noResults}</p>}
      </div>
    </div>
  );
}

function useAppTours(id: string) {
  const { tours } = useApp();
  return tours.find((x) => x.id === id || x.slug === id);
}
