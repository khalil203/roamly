import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BarChart3, BookOpen, CalendarDays, CreditCard, Globe2, LayoutDashboard, LogOut,
  Menu, Percent, Settings, ShieldCheck, Star, Users, X, ArrowLeftRight, MapPin
} from "lucide-react";
import { useApp } from "../../store/AppContext";
import { Toasts } from "../../components/ui";

export function AdminHeader({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">{title}</h1>
        {sub && <p className="mt-1 text-sm text-slate-soft">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export default function AdminLayout() {
  const { t, user, login, logout, notify } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-navy p-6">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold-3"><ShieldCheck size={26} /></span>
          <h1 className="mt-4 text-xl font-bold text-navy">{t.admin.brand}</h1>
          <p className="mt-2 text-sm text-slate-soft">{t.auth.demoNote}</p>
          <div className="mt-6 grid gap-2">
            <button type="button" className="btn-gold w-full" onClick={() => {
              const u = login("admin@roamly.com", "admin");
              notify(t.auth.welcome.replace("{name}", u.name), "success");
            }}>{t.auth.demoAdmin}</button>
            <Link to="/" className="btn-outline w-full">{t.admin.backSite}</Link>
          </div>
        </div>
      </div>
    );
  }

  const links = [
    { to: "/admin", end: true, label: t.admin.overview, icon: LayoutDashboard },
    { to: "/admin/bookings", label: t.admin.bookings, icon: CalendarDays },
    { to: "/admin/tours", label: t.admin.tours, icon: MapPin },
    { to: "/admin/customers", label: t.admin.customers, icon: Users },
    { to: "/admin/reviews", label: t.admin.reviews, icon: Star },
    { to: "/admin/payments", label: t.admin.payments, icon: CreditCard },
    { to: "/admin/coupons", label: t.admin.coupons, icon: Percent },
    { to: "/admin/content", label: t.admin.content, icon: BookOpen },
    { to: "/admin/translations", label: t.admin.translations, icon: Globe2 },
    { to: "/admin/reports", label: t.admin.reports, icon: BarChart3 },
    { to: "/admin/settings", label: t.admin.settings, icon: Settings }
  ];

  return (
    <div className="flex min-h-dvh bg-[#f3f5f8]">
      {open && <button aria-label="close" className="fixed inset-0 z-40 bg-navy/40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 start-0 z-50 flex w-64 flex-col bg-navy transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"}`}>
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link to="/admin" className="flex items-center gap-2.5">
            <img src={`${import.meta.env.BASE_URL}logo-mark.svg`} alt="" className="h-8 w-8" />
            <span className="text-sm font-extrabold tracking-[0.12em] text-white">ROAMLY</span>
          </Link>
          <button type="button" onClick={() => setOpen(false)} className="text-white/50 lg:hidden"><X size={18} /></button>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${isActive ? "bg-gold text-navy" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>
              <l.icon size={16} /> {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-3">
          <Link to="/" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] font-semibold text-white/50 hover:text-white"><ArrowLeftRight size={14} /> {t.admin.backSite}</Link>
          <button type="button" onClick={() => { logout(); navigate("/"); }} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] font-semibold text-red-300 hover:bg-red-500/10"><LogOut size={14} /> {t.admin.logout}</button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-navy/8 bg-white/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setOpen(true)} className="text-navy lg:hidden"><Menu size={20} /></button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-3">{t.admin.brand}</p>
              <p className="text-sm font-bold text-navy">{t.admin.welcome.replace("{name}", user.name.split(" ")[0])}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full bg-gold/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-gold-3 sm:inline">{t.admin.demoMode}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-navy" style={{ background: user.avatarColor }}>{user.name.charAt(0)}</span>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
          <p className="mt-8 text-center text-[10px] text-slate-soft/60">{t.admin.demoAdminNote} · <Link to="/terms" className="underline">{t.footer.terms}</Link></p>
        </main>
        <Toasts />
      </div>
    </div>
  );
}
