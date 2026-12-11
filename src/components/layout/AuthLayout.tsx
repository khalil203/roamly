import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { img } from "../../data/helpers";

export default function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const { t } = useApp();
  return (
    <section className="container-x py-8 sm:py-12">
      <div className="grid overflow-hidden rounded-[32px] border border-navy/8 bg-white shadow-soft lg:grid-cols-2">
        <div className="relative hidden min-h-[640px] lg:block">
          <img src={img("dest/chiang-mai.webp")} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/20" />
          <div className="relative flex h-full flex-col justify-between p-10 text-white">
            <Link to="/" className="flex items-center gap-2.5">
              <img src={`${import.meta.env.BASE_URL}logo-mark.svg`} alt="" className="h-9 w-9" />
              <span className="text-lg font-extrabold tracking-[0.14em]">ROAMLY</span>
            </Link>
            <div>
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy"><Sparkles size={18} /></span>
              <p className="text-balance text-2xl font-bold leading-snug">“{(t.reviewQuotes as Record<string, string>).q5}”</p>
              <p className="mt-3 text-xs font-semibold text-white/50">Sarah B. · Thailand</p>
              <div className="mt-8 flex items-center gap-2 text-[11px] font-semibold text-white/50">
                <ShieldCheck size={14} className="text-gold" /> {t.common.demoNotice}
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 sm:p-10 lg:p-12">
          <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-soft hover:text-navy">
            <ArrowLeft size={14} className="rtl:rotate-180" /> {t.common.backHome}
          </Link>
          <h1 className="text-balance text-2xl font-extrabold text-navy sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-soft">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </section>
  );
}
