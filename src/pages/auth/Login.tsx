import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserRound, ShieldCheck } from "lucide-react";
import { useApp } from "../../store/AppContext";
import AuthLayout from "../../components/layout/AuthLayout";

export default function Login() {
  const { t, login, notify } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || "/account";
  const [email, setEmail] = useState("layla.alfarsi@example.com");
  const [password, setPassword] = useState("roamly");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = t.auth.invalidEmail;
    if (password.length < 6) errs.password = t.auth.shortPassword;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const u = login(email, email === "admin@roamly.com" ? "admin" : "customer");
    notify(t.auth.welcome.replace("{name}", u.name), "success");
    navigate(email === "admin@roamly.com" ? "/admin" : from, { replace: true });
  };

  const demo = (role: "customer" | "admin") => {
    const u = login(role === "admin" ? "admin@roamly.com" : "layla.alfarsi@example.com", role);
    notify(t.auth.welcome.replace("{name}", u.name), "success");
    navigate(role === "admin" ? "/admin" : from, { replace: true });
  };

  return (
    <AuthLayout title={t.auth.loginTitle} subtitle={t.auth.loginSub}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="email">{t.auth.email}</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" autoComplete="email" />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label" htmlFor="password">{t.auth.password}</label>
            <Link to="/forgot-password" className="mb-1.5 text-xs font-bold text-gold-3 hover:underline">{t.auth.forgot}</Link>
          </div>
          <div className="relative">
            <input id="password" type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="input pe-11" autoComplete="current-password" />
            <button type="button" onClick={() => setShow(!show)} className="absolute end-3 top-1/2 -translate-y-1/2 text-navy/40 hover:text-navy" aria-label="toggle password">
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>
        <button type="submit" className="btn-gold w-full">{t.auth.submitLogin}</button>
      </form>

      <div className="my-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-wide text-slate-soft/70">
        <span className="h-px flex-1 bg-navy/8" /> {t.common.demo} <span className="h-px flex-1 bg-navy/8" />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <button type="button" onClick={() => demo("customer")} className="btn-outline btn-sm"><UserRound size={14} /> {t.auth.demoCustomer}</button>
        <button type="button" onClick={() => demo("admin")} className="btn-outline btn-sm"><ShieldCheck size={14} /> {t.auth.demoAdmin}</button>
      </div>
      <p className="mt-4 rounded-xl bg-gold/10 px-3 py-2 text-center text-[10px] font-semibold leading-4 text-gold-3">{t.auth.demoNote}</p>

      <p className="mt-6 text-center text-sm text-slate-soft">
        {t.auth.noAccount} <Link to="/register" className="font-bold text-navy hover:text-gold-3">{t.nav.register}</Link>
      </p>
    </AuthLayout>
  );
}
