import { useEffect, useId, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Star, X, Check, AlertCircle, Info, Minus, Plus, ArrowRight } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { formatMoney } from "../../lib/currency";
import type { Loc } from "../../types";

export const pick = (v: Loc, lang: "ar" | "fr" | "en") => v[lang] || v.en;

export function Stars({ value, size = 13, className = "" }: { value: number; size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} strokeWidth={1.5}
          className={n <= Math.round(value) ? "fill-gold text-gold" : "text-navy/20"} />
      ))}
    </span>
  );
}

export function Rating({ value, count, light = false }: { value: number; count?: number; light?: boolean }) {
  const { t } = useApp();
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${light ? "text-white/80" : "text-slate-soft"}`}>
      <Star size={13} className="fill-gold text-gold" />
      <span className={light ? "text-white" : "text-navy"}>{value.toFixed(1)}</span>
      {count !== undefined && <span className="font-normal opacity-75">({count.toLocaleString()} {t.common.reviews})</span>}
    </span>
  );
}

export function Price({ usd, className = "", strike }: { usd: number; className?: string; strike?: number }) {
  const { currency, lang } = useApp();
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-extrabold">{formatMoney(usd, currency, lang)}</span>
      {strike !== undefined && <span className="text-xs font-medium text-slate-soft line-through">{formatMoney(strike, currency, lang)}</span>}
    </span>
  );
}

export function SectionHead({ eyebrow, title, sub, action, align = "start", light = false }: {
  eyebrow?: string; title: string; sub?: string; action?: ReactNode; align?: "start" | "center"; light?: boolean;
}) {
  return (
    <div className={`mb-8 flex flex-col gap-4 sm:mb-10 ${align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"}`}>
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className={`eyebrow ${light ? "text-gold-2" : ""}`}>{eyebrow}</p>}
        <h2 className={`text-balance text-3xl leading-tight sm:text-4xl ${light ? "text-white" : "text-navy"}`}>{title}</h2>
        {sub && <p className={`mt-3 text-pretty text-[15px] leading-7 ${light ? "text-white/70" : "text-slate-soft"}`}>{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function EmptyState({ icon, title, text, action }: { icon?: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
      {icon && <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-navy/60">{icon}</div>}
      <h3 className="text-lg font-bold text-navy">{title}</h3>
      {text && <p className="mt-2 max-w-sm text-sm leading-6 text-slate-soft">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function Accordion({ items, className = "" }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`divide-y divide-navy/8 overflow-hidden rounded-3xl border border-navy/10 bg-white ${className}`}>
      {items.map((item, i) => (
        <div key={i}>
          <button type="button" onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-start sm:px-7"
            aria-expanded={open === i}>
            <span className="text-[15px] font-bold text-navy">{item.q}</span>
            <ChevronDown size={18} className={`shrink-0 text-navy/50 transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="px-5 pb-6 text-sm leading-7 text-slate-soft sm:px-7">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}

export function Stepper({ value, onChange, min = 0, max = 12, label }: {
  value: number; onChange: (v: number) => void; min?: number; max?: number; label: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm font-semibold text-navy">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`minus ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-navy/15 text-navy transition hover:border-navy disabled:opacity-30">
          <Minus size={14} />
        </button>
        <span className="w-5 text-center text-sm font-bold tabular-nums">{value}</span>
        <button type="button" aria-label={`plus ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-navy/15 text-navy transition hover:border-navy disabled:opacity-30">
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export function Toasts() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-5 z-[90] flex flex-col items-center gap-2 sm:inset-x-auto sm:end-6 sm:items-end">
      {toasts.map((toast) => {
        const Icon = toast.type === "error" ? AlertCircle : toast.type === "info" ? Info : Check;
        return (
          <div key={toast.id} className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-white/10 bg-navy px-4 py-3 text-white shadow-soft">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${toast.type === "error" ? "bg-red-500/20 text-red-300" : "bg-gold text-navy"}`}>
              <Icon size={15} />
            </span>
            <p className="flex-1 text-sm font-medium">{toast.message}</p>
            <button type="button" aria-label="close" onClick={() => dismissToast(toast.id)} className="text-white/50 hover:text-white">
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-soft">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span className="text-navy/25">/</span>}
          {item.to ? <Link to={item.to} className="transition hover:text-navy">{item.label}</Link> : <span className="text-navy">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({ eyebrow, title, sub, image, crumbs, children }: {
  eyebrow?: string; title: string; sub?: string; image?: string; crumbs?: { label: string; to?: string }[]; children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/80 to-navy" />
      <div className="container-x relative py-14 sm:py-20">
        {crumbs && <div className="mb-5 [&_a]:text-white/60 [&_a:hover]:text-gold [&_span]:text-white/90 [&_span.text-navy]:text-white [&_.text-slate-soft]:text-white/60">{<Breadcrumbs items={crumbs} />}</div>}
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow text-gold-2">{eyebrow}</p>}
          <h1 className="text-balance text-4xl leading-tight text-white sm:text-5xl">{title}</h1>
          {sub && <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-7 text-white/70 sm:text-base">{sub}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function ArrowLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`link-arrow group ${className}`}>
      {children}
      <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
    </Link>
  );
}

export function DemoNote({ children }: { children?: ReactNode }) {
  const { t } = useApp();
  return (
    <p className="flex items-start gap-2 rounded-2xl bg-gold/10 px-4 py-3 text-xs font-medium leading-5 text-gold-3">
      <Info size={15} className="mt-0.5 shrink-0" />
      {children || t.common.demoNotice}
    </p>
  );
}

export function useOutsideClose(onClose: () => void, active: boolean) {
  const id = useId();
  useEffect(() => {
    if (!active) return;
    const handler = (e: MouseEvent) => {
      const el = document.getElementById(id);
      if (el && !el.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [active, onClose, id]);
  return id;
}
