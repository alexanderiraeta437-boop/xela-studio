"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { readCookieConsent, saveCookieConsent } from "@/lib/cookies";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [configuring, setConfiguring] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    const existing = readCookieConsent();
    if (!existing) {
      setVisible(true);
    } else {
      setAnalytics(existing.analytics);
      setAdvertising(existing.advertising);
    }

    const handleOpenPreferences = () => {
      const current = readCookieConsent();
      if (current) {
        setAnalytics(current.analytics);
        setAdvertising(current.advertising);
      }
      setConfiguring(true);
      setVisible(true);
    };

    window.addEventListener("xela-open-cookie-settings", handleOpenPreferences);
    return () => window.removeEventListener("xela-open-cookie-settings", handleOpenPreferences);
  }, []);

  if (!visible) return null;

  const acceptAll = () => {
    saveCookieConsent({ analytics: true, advertising: true });
    setVisible(false);
    setConfiguring(false);
  };

  const rejectNonEssential = () => {
    saveCookieConsent({ analytics: false, advertising: false });
    setVisible(false);
    setConfiguring(false);
  };

  const saveCustom = () => {
    saveCookieConsent({ analytics, advertising });
    setVisible(false);
    setConfiguring(false);
  };

  return (
    <aside
      aria-label="Consentimiento de cookies"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-[#27272A] bg-[#111113]/95 p-5 shadow-2xl backdrop-blur-xl sm:p-6"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
              <Cookie className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#FAFAFA] sm:text-base">
                Tu privacidad en Xela Studio
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                Usamos cookies técnicas esenciales para mantener tu sesión de <strong className="text-zinc-200">Xela ID</strong> y la seguridad del sitio. Las cookies analíticas permanecen bloqueadas hasta que otorgues tu consentimiento. Consulta nuestra{" "}
                <Link href="/cookies" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                  Política de Cookies
                </Link>{" "}
                y{" "}
                <Link href="/privacidad" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                  Política de Privacidad
                </Link>
                .
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={rejectNonEssential}
            aria-label="Rechazar cookies no esenciales y cerrar"
            className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {configuring && (
          <div className="grid gap-3 rounded-xl border border-[#27272A] bg-[#09090B] p-4 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-800/80 bg-[#111113] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-100">Técnicas / Esenciales</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                  <ShieldCheck className="h-3 w-3" />
                  Siempre activas
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                Indispensables para autenticación Xela ID, seguridad y guardado de preferencias.
              </p>
            </div>

            <label className="flex cursor-pointer flex-col justify-between rounded-lg border border-zinc-800/80 bg-[#111113] p-3 transition hover:border-zinc-700">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-100">Analíticas</span>
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                    className="h-4 w-4 accent-cyan-500"
                  />
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                  Medición anónima de visitas y rendimiento (GA4 / Vercel Analytics).
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer flex-col justify-between rounded-lg border border-zinc-800/80 bg-[#111113] p-3 transition hover:border-zinc-700">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-100">Publicitarias</span>
                  <input
                    type="checkbox"
                    checked={advertising}
                    onChange={(e) => setAdvertising(e.target.checked)}
                    className="h-4 w-4 accent-cyan-500"
                  />
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                  Bloqueadas por defecto; actualmente inactivas salvo consentimiento explícito.
                </p>
              </div>
            </label>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => setConfiguring((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            <Settings2 className="h-3.5 w-3.5" />
            {configuring ? "Ocultar configuración" : "Configurar"}
          </button>

          <button
            type="button"
            onClick={rejectNonEssential}
            className="rounded-lg border border-[#27272A] bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
          >
            Rechazar no esenciales
          </button>

          {configuring ? (
            <button
              type="button"
              onClick={saveCustom}
              className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              Guardar preferencias
            </button>
          ) : (
            <button
              type="button"
              onClick={acceptAll}
              className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              Aceptar todas
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
