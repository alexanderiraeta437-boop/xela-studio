"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { readCookieConsent, saveCookieConsent } from "@/lib/cookies";

export function CookiesPreferencesPanel() {
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = readCookieConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setAdvertising(existing.advertising);
    }
  }, []);

  const handleSave = () => {
    saveCookieConsent({ analytics, advertising });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleAcceptAll = () => {
    setAnalytics(true);
    setAdvertising(true);
    saveCookieConsent({ analytics: true, advertising: true });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleRejectNonEssential = () => {
    setAnalytics(false);
    setAdvertising(false);
    saveCookieConsent({ analytics: false, advertising: false });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-[#111113] p-6">
      <h2 className="text-lg font-semibold text-[#FAFAFA]">
        Panel de preferencias de cookies
      </h2>
      <p className="mt-1.5 text-xs text-zinc-400">
        Tus cambios se guardan inmediatamente en <code className="text-cyan-300">localStorage</code> y en la cookie técnica <code className="text-cyan-300">xela_cookie_consent</code>.
      </p>

      <div className="mt-5 space-y-3">
        <div className="flex items-start justify-between gap-4 rounded-xl border border-[#27272A] bg-[#09090B] p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-[#FAFAFA]">
                Técnicas / Esenciales
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                <ShieldCheck className="h-3 w-3" />
                Siempre activas
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Necesarias para mantener la sesión de Xela ID, protección CSRF y recordar tu configuración de privacidad.
            </p>
          </div>
          <input
            type="checkbox"
            checked
            disabled
            aria-label="Cookies técnicas esenciales siempre activas"
            className="mt-1 h-4 w-4 accent-emerald-500"
          />
        </div>

        <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#27272A] bg-[#09090B] p-4 transition hover:border-zinc-700">
          <div>
            <span className="text-sm font-semibold text-[#FAFAFA]">
              Analíticas (Google Analytics 4 / Vercel Analytics)
            </span>
            <p className="mt-1 text-xs text-zinc-400">
              Bloqueadas hasta que las aceptes. Permiten medir visitas y rendimiento de secciones de forma anónima.
            </p>
          </div>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => setAnalytics(e.target.checked)}
            className="mt-1 h-4 w-4 accent-cyan-500"
          />
        </label>

        <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#27272A] bg-[#09090B] p-4 transition hover:border-zinc-700">
          <div>
            <span className="text-sm font-semibold text-[#FAFAFA]">
              Publicitarias
            </span>
            <p className="mt-1 text-xs text-zinc-400">
              Bloqueadas por defecto. Actualmente no activas en Xela Studio o sujetas a tu consentimiento previo explícito.
            </p>
          </div>
          <input
            type="checkbox"
            checked={advertising}
            onChange={(e) => setAdvertising(e.target.checked)}
            className="mt-1 h-4 w-4 accent-cyan-500"
          />
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
        >
          Guardar preferencias
        </button>
        <button
          type="button"
          onClick={handleAcceptAll}
          className="rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-600"
        >
          Aceptar todas
        </button>
        <button
          type="button"
          onClick={handleRejectNonEssential}
          className="rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-600"
        >
          Rechazar no esenciales
        </button>

        {saved && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            Preferencias actualizadas
          </span>
        )}
      </div>
    </div>
  );
}
