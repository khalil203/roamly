import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Download, X } from "lucide-react";
import { useApp } from "../store/AppContext";
import { useInstall } from "../lib/useInstall";

const HIDDEN = ["/install", "/admin"];

export default function InstallBanner() {
  const { t } = useApp();
  const { canInstall, installed, ios } = useInstall();
  const { pathname } = useLocation();
  const [dismissed, setDismissed] = useState(() => {
    try { return localStorage.getItem("roamly.installDismissed") === "1"; } catch { return false; }
  });

  if (installed || dismissed || !(canInstall || ios)) return null;
  if (HIDDEN.some((h) => pathname.startsWith(h)) || pathname.startsWith("/booking") || pathname.startsWith("/confirmation")) return null;

  const close = () => {
    setDismissed(true);
    try { localStorage.setItem("roamly.installDismissed", "1"); } catch { /* storage may be blocked */ }
  };

  return (
    <div className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:start-4 sm:max-w-sm" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-navy p-3 text-white shadow-soft">
        <img src={`${import.meta.env.BASE_URL}icons/icon-192.png`} alt="" className="h-11 w-11 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold">{t.install.promptTitle}</p>
          <p className="mt-0.5 line-clamp-2 text-[10px] leading-4 text-white/55">{t.install.promptText}</p>
        </div>
        <Link to="/install" className="btn-gold btn-sm shrink-0 !px-3 !py-1.5 text-[11px]"><Download size={13} /> {t.install.cta}</Link>
        <button type="button" onClick={close} aria-label={t.common.close ?? "Close"} className="shrink-0 text-white/40 hover:text-white"><X size={16} /></button>
      </div>
    </div>
  );
}
