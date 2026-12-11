import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useApp } from "../../store/AppContext";
import AuthLayout from "../../components/layout/AuthLayout";

export default function Register() {
  const { t, login, notify } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", country: "UAE" });
  const [show, setShow] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = t.auth.nameRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t.auth.invalidEmail;
    if (form.password.length < 6) errs.password = t.auth.shortPassword;
    if (form.password !== form.confirm) errs.confirm = t.auth.mismatch;
    if (!agree) errs.agree = t.auth.termsRequired;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const u = login(form.email, "customer");
    notify(t.auth.welcome.replace("{name}", form.name || u.name), "success");
    navigate("/account");
  };

  return (
    <AuthLayout title={t.auth.registerTitle} subtitle={t.auth.registerSub}>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="name">{t.auth.fullName}</label>
            <input id="name" value={form.name} onChange={(e) => set("name", e.target.value)} className="input" autoComplete="name" />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>
          <div>
            <label className="label" htmlFor="country">{t.auth.country}</label>
            <select id="country" value={form.country} onChange={(e) => set("country", e.target.value)} className="input">
              {["Thailand", "UAE", "Saudi Arabia", "Qatar", "Lebanon", "Morocco", "France", "UK", "Egypt", "Germany", "Italy"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="label" htmlFor="email">{t.auth.email}</label>
          <input id="email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="input" autoComplete="email" />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="password">{t.auth.password}</label>
            <div className="relative">
              <input id="password" type={show ? "text" : "password"} value={form.password} onChange={(e) => set("password", e.target.value)} className="input pe-10" autoComplete="new-password" />
              <button type="button" onClick={() => setShow(!show)} className="absolute end-3 top-1/2 -translate-y-1/2 text-navy/40" aria-label="toggle password">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
            {errors.password && <p className="field-error">{errors.password}</p>}
          </div>
          <div>
            <label className="label" htmlFor="confirm">{t.auth.confirmPassword}</label>
            <input id="confirm" type={show ? "text" : "password"} value={form.confirm} onChange={(e) => set("confirm", e.target.value)} className="input" autoComplete="new-password" />
            {errors.confirm && <p className="field-error">{errors.confirm}</p>}
          </div>
        </div>
        <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-5 text-slate-soft">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 accent-gold" />
          <span>{t.auth.terms} <Link to="/terms" className="font-bold text-navy hover:text-gold-3">{t.auth.termsLink}</Link></span>
        </label>
        {errors.agree && <p className="field-error">{errors.agree}</p>}
        <button type="submit" className="btn-gold w-full">{t.auth.submitRegister}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-soft">
        {t.auth.haveAccount} <Link to="/login" className="font-bold text-navy hover:text-gold-3">{t.nav.login}</Link>
      </p>
    </AuthLayout>
  );
}
