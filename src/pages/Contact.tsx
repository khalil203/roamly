import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send, CheckCircle2 } from "lucide-react";
import { useApp } from "../store/AppContext";
import { PageHero } from "../components/ui";

export default function Contact() {
  const { t, notify } = useApp();
  const [form, setForm] = useState({ name: "", email: "", subject: "trip", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = t.common.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t.auth.invalidEmail;
    if (form.message.trim().length < 10) errs.message = t.common.required;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(true);
    notify(t.common.success, "success");
  };

  return (
    <div>
      <PageHero eyebrow={t.contactPage.kicker} title={t.contactPage.title} sub={t.contactPage.subtitle}
        image={`${import.meta.env.BASE_URL}images/dest/dubai.webp`}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: t.nav.contact }]} />

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="card p-6 sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <CheckCircle2 size={48} className="text-emerald-600" />
                <h2 className="mt-4 text-2xl font-bold text-navy">{t.contactPage.successTitle}</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-soft">{t.contactPage.successText}</p>
                <div className="mt-6 flex gap-3">
                  <Link to="/tours" className="btn-navy btn-sm">{t.nav.tours}</Link>
                  <button type="button" onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "trip", message: "" }); }} className="btn-outline btn-sm">{t.common.back}</button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-navy">{t.contactPage.formTitle}</h2>
                <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="c-name">{t.contactPage.name}</label>
                    <input id="c-name" value={form.name} onChange={(e) => set("name", e.target.value)} className="input" placeholder={t.auth.fullName} />
                    {errors.name && <p className="field-error">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="label" htmlFor="c-email">{t.contactPage.email}</label>
                    <input id="c-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="input" placeholder="you@example.com" />
                    {errors.email && <p className="field-error">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="c-subject">{t.contactPage.subject}</label>
                    <select id="c-subject" value={form.subject} onChange={(e) => set("subject", e.target.value)} className="input">
                      <option value="trip">{t.contactPage.subjectTrip}</option>
                      <option value="group">{t.contactPage.subjectGroup}</option>
                      <option value="custom">{t.contactPage.subjectCustom}</option>
                      <option value="press">{t.contactPage.subjectPress}</option>
                      <option value="other">{t.contactPage.subjectOther}</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="c-message">{t.contactPage.message}</label>
                    <textarea id="c-message" rows={5} value={form.message} onChange={(e) => set("message", e.target.value)} className="input resize-none" placeholder={t.checkout.requestsPlaceholder} />
                    {errors.message && <p className="field-error">{errors.message}</p>}
                  </div>
                  <div className="sm:col-span-2 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-[11px] font-semibold text-slate-soft">{t.contactPage.response}</p>
                    <button type="submit" className="btn-gold"><Send size={15} /> {t.contactPage.send}</button>
                  </div>
                </form>
              </>
            )}
          </div>

          <div className="space-y-4">
            <div className="card p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-navy"><MapPin size={17} className="text-gold-3" /> {t.contactPage.office}</h3>
              <p className="mt-2 text-[13px] leading-6 text-slate-soft">{t.contactPage.addressLine}</p>
              <p className="mt-2 flex items-center gap-2 text-[13px] font-semibold text-navy"><Clock size={14} className="text-gold-3" /> {t.contactPage.hours}</p>
            </div>
            <div className="card p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-navy"><Phone size={17} className="text-gold-3" /> {t.contactPage.callTitle}</h3>
              <p className="mt-2 text-[13px] font-semibold text-slate-soft">+971 4 000 1234</p>
              <p className="mt-1 flex items-center gap-2 text-[13px] text-slate-soft"><MessageCircle size={14} className="text-emerald-600" /> WhatsApp: +971 50 000 1111</p>
            </div>
            <div className="card p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-navy"><Mail size={17} className="text-gold-3" /> {t.contactPage.emailTitle}</h3>
              <p className="mt-2 text-[13px] font-semibold text-slate-soft">hello@roamly.travel</p>
              <p className="mt-1 text-[11px] text-slate-soft">{t.contactPage.response}</p>
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white">
              <div className="absolute inset-0 bg-grain opacity-20" />
              <div className="relative">
                <h3 className="text-base font-bold">{t.contactPage.mapTitle}</h3>
                <p className="mt-1 text-[13px] text-white/60">{t.contactPage.mapText}</p>
                <div className="mt-4 flex h-24 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <span className="relative flex h-10 w-10 items-center justify-center">
                    <span className="absolute h-10 w-10 animate-ping rounded-full bg-gold/20" />
                    <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gold text-navy"><MapPin size={16} /></span>
                  </span>
                </div>
              </div>
            </div>
            <Link to="/faq" className="block text-center text-xs font-bold text-gold-3 hover:underline">{t.contactPage.faqLink}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
