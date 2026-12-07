import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cookie } from "lucide-react";
import { CookiesPreferencesPanel } from "@/components/CookiesPreferencesPanel";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description:
    "Política de Cookies de Xela Studio: categorías técnicas esenciales, analíticas bloqueadas por defecto y configuración de consentimiento.",
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-cyan-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver al inicio
      </Link>

      <header className="mt-6 border-b border-[#27272A] pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
          <Cookie className="h-3.5 w-3.5" />
          <span>Transparencia y Consentimiento</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
          Política de Cookies
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Control total sobre tus cookies y tecnologías de almacenamiento local en Xela Studio.
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-300">
        <CookiesPreferencesPanel />

        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            ¿Qué son las cookies y cómo las usamos?
          </h2>
          <p className="mt-3 text-zinc-400">
            Las cookies y el almacenamiento local (<code className="text-zinc-200">localStorage</code>) permiten recordar tu sesión de <strong className="text-zinc-200">Xela ID</strong>, garantizar la seguridad del portal y, únicamente si lo autorizas expresamente, medir de manera anónima el rendimiento de nuestras páginas.
          </p>
        </section>

        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            Categorías de cookies
          </h2>
          <div className="mt-4 space-y-4 text-zinc-400">
            <div>
              <h3 className="font-semibold text-zinc-200">
                1. Cookies Técnicas / Esenciales (siempre activas)
              </h3>
              <p className="mt-1">
                Son imprescindibles para el funcionamiento técnico del portal: mantener iniciada tu sesión de Xela ID mediante Firebase Auth, proteger formularios y conservar tu elección de consentimiento en <code className="text-zinc-200">xela_cookie_consent</code>.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-200">
                2. Cookies Analíticas (bloqueadas hasta aceptación)
              </h3>
              <p className="mt-1">
                Destinadas a la medición anónima de visitas, tiempos de carga y uso de secciones (Google Analytics 4 / Vercel Analytics).{" "}
                <strong className="text-zinc-200">
                  Los scripts de analítica NO se cargan ni ejecutan si rechazas las cookies no esenciales o mientras no otorgues tu consentimiento.
                </strong>
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-200">
                3. Cookies Publicitarias (bloqueadas por defecto)
              </h3>
              <p className="mt-1">
                Actualmente no utilizamos cookies publicitarias activas en el portal; en caso de habilitarse en el futuro, permanecerán bloqueadas por defecto y sujetas a tu consentimiento previo explícito.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
