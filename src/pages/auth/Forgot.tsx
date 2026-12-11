import { useState } from "react";
import { Link } from "react-router-dom";
import { MailCheck } from "lucide-react";
import { useApp } from "../../store/AppContext";
import AuthLayout from "../../components/layout/AuthLayout";

export default function Forgot() {
  const { t, notify } = useApp();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError(t.auth.invalidEmail); return; }
    setError("");
    setSent(true);
    notify(t.auth.forgotSent, "success");
  };

  return (
    <AuthLayout title={t.auth.forgotTitle} subtitle={t.auth.forgotSub}>
      {sent ? (
        <div className="rounded-2xl bg-emerald-50 p-6 text-center">
          <MailCheck size={36} className="mx-auto text-emerald-600" />
          <p className="mt-3 text-sm font-semibold leading-6 text-emerald-900">{t.auth.forgotSent}</p>
          <Link to="/login" className="btn-navy btn-sm mt-5">{t.auth.backToLogin}</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label" htmlFor="email">{t.auth.email}</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" autoComplete="email" />
            {error && <p className="field-error">{error}</p>}
          </div>
          <button type="submit" className="btn-gold w-full">{t.auth.submitForgot}</button>
          <Link to="/login" className="block text-center text-sm font-bold text-navy hover:text-gold-3">{t.auth.backToLogin}</Link>
        </form>
      )}
    </AuthLayout>
  );
}
