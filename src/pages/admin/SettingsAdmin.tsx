import { useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import { useApp } from "../../store/AppContext";
import { AdminHeader } from "./AdminLayout";
import { LANG_META, CURRENCY_CODES } from "../../i18n";
import type { Currency } from "../../types";

export default function SettingsAdmin() {
  const { t, settings, updateSettings, resetAll, notify } = useApp();
  const [form, setForm] = useState({ ...settings });

  const save = () => {
    updateSettings(form);
    notify(t.admin.settingsSaved, "success");
  };

  const reset = () => {
    if (window.confirm(t.settings.resetNote)) {
      resetAll();
      notify(t.settings.reset, "info");
    }
  };

  return (
    <div>
      <AdminHeader title={t.admin.settingsTitle} sub={t.admin.demoAdminNote}
        action={<button type="button" onClick={save} className="btn-gold btn-sm"><Save size={14} /> {t.admin.saveSettings}</button>} />

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-navy/8 bg-white p-5">
          <h2 className="mb-4 text-base font-bold text-navy">{t.admin.brand}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className="label">{t.admin.brandTagline}</label>
              <input value={form.brandTagline} onChange={(e) => setForm({ ...form, brandTagline: e.target.value })} className="input" /></div>
            <div><label className="label">{t.admin.supportEmail}</label><input dir="ltr" type="email" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} className="input" /></div>
            <div><label className="label">{t.admin.phone}</label><input dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" /></div>
            <div className="sm:col-span-2"><label className="label">{t.admin.address}</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input" /></div>
            <div><label className="label">{t.admin.defaultCurrency}</label>
              <select value={form.defaultCurrency} onChange={(e) => setForm({ ...form, defaultCurrency: e.target.value as Currency })} className="input">
                {CURRENCY_CODES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select></div>
            <div><label className="label">{t.admin.demoMode}</label>
              <select value={form.demoMode ? "1" : "0"} onChange={(e) => setForm({ ...form, demoMode: e.target.value === "1" })} className="input">
                <option value="1">{t.common.yes}</option><option value="0">{t.common.no}</option>
              </select></div>
          </div>
          <button type="button" onClick={save} className="btn-gold btn-sm mt-5"><Save size={14} /> {t.admin.saveSettings}</button>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-navy/8 bg-white p-5">
            <h2 className="mb-2 text-base font-bold text-navy">{t.admin.language}</h2>
            <div className="space-y-2">
              {LANG_META.map((m) => (
                <div key={m.code} className="flex items-center justify-between rounded-xl bg-ivory px-3 py-2">
                  <span className="text-sm font-semibold text-navy">{m.native}</span>
                  <span className="text-[10px] font-bold uppercase text-slate-soft">{m.code}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-red-200 bg-red-50/60 p-5">
            <h2 className="text-base font-bold text-red-700">{t.settings.reset}</h2>
            <p className="mt-1 text-[11px] leading-relaxed text-red-700/70">{t.settings.resetNote}</p>
            <button type="button" onClick={reset} className="btn-outline btn-sm mt-3 border-red-300 text-red-700"><RotateCcw size={13} /> {t.settings.reset}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
