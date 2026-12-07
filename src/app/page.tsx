"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cpu,
  Download,
  FileText,
  Lock,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { useXelaAuth } from "@/context/XelaAuthContext";
import { AppsCatalog } from "@/components/AppsCatalog";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const { user, openAuthModal } = useXelaAuth();

  const handleQuoteSoftware = () => {
    window.dispatchEvent(
      new CustomEvent("xela-select-contact-subject", { detail: "Cotización Web/App" })
    );
    const contactEl = document.getElementById("contacto");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* HERO SECTION */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-[#09090B] pb-20 pt-16 sm:pb-28 sm:pt-24"
      >
        {/* Subtle Linear/Vercel radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-500/15 via-blue-600/10 to-transparent blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
              <Image
                src="/images/logo-xela.png"
                alt="Xela Studio"
                width={16}
                height={16}
                className="h-4 w-4 rounded-sm object-contain"
              />
              <span>Estudio Tecnológico · Aplicaciones y Software</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-6xl">
              Software moderno,{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                rápido y confiable
              </span>
            </h1>

            <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Bienvenido al portal oficial de <strong className="text-zinc-200">Xela Studio</strong>. Explora nuestras aplicaciones, descarga los APKs oficiales en tiempo real, sincroniza tu progreso con tu cuenta única <strong className="text-zinc-200">Xela ID</strong> o cotiza software a medida.
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#aplicaciones"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                Descargar APK / Abrir App
              </a>

              <button
                type="button"
                onClick={() => openAuthModal(user ? "login" : "register")}
                className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#111113] px-5 py-3 text-sm font-semibold text-[#FAFAFA] transition hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <UserPlus className="h-4 w-4 text-cyan-400" />
                {user ? "Mi Xela ID" : "Crear Xela ID"}
              </button>

              <button
                type="button"
                onClick={handleQuoteSoftware}
                className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-5 py-3 text-sm font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white"
              >
                <Code2 className="h-4 w-4 text-blue-400" />
                Cotizar Software
              </button>
            </div>
          </div>

          {/* Ecosystem Highlights */}
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#27272A] bg-[#111113]/90 p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                <Cpu className="h-4 w-4" />
              </div>
              <h2 className="mt-3.5 text-sm font-semibold text-[#FAFAFA]">
                Distribución en Tiempo Real
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Versiones y enlaces oficiales sincronizados directamente con Firebase Firestore para garantizar descargas auténticas.
              </p>
            </div>

            <div className="rounded-2xl border border-[#27272A] bg-[#111113]/90 p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <Lock className="h-4 w-4" />
              </div>
              <h2 className="mt-3.5 text-sm font-semibold text-[#FAFAFA]">
                Cuenta Única Xela ID
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Inicia sesión con correo o Google y conserva tu progreso, rankings y avisos de lanzamiento en todo el ecosistema.
              </p>
            </div>

            <div className="rounded-2xl border border-[#27272A] bg-[#111113]/90 p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Sparkles className="h-4 w-4" />
              </div>
              <h2 className="mt-3.5 text-sm font-semibold text-[#FAFAFA]">
                Ingeniería y Software a Medida
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Creamos plataformas web, apps móviles y soluciones en la nube con altos estándares de seguridad y rendimiento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APPS CATALOG SECTION */}
      <AppsCatalog />

      {/* TRUST & LEGAL TRANSPARENCY SECTION */}
      <section
        id="legal"
        aria-labelledby="legal-heading"
        className="border-t border-[#27272A] bg-[#0B0B0E] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-3 py-1 text-xs font-medium text-zinc-300">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                <span>Seguridad y Cumplimiento</span>
              </div>
              <h2
                id="legal-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl"
              >
                Transparencia, privacidad y marco legal
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Operamos con políticas claras de privacidad, consentimiento real de cookies y condiciones transparentes para usuarios y clientes.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Link
              href="/privacidad"
              className="group flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#111113] p-5 transition hover:border-cyan-500/50"
            >
              <div>
                <FileText className="h-5 w-5 text-cyan-400" />
                <h3 className="mt-3 text-base font-semibold text-[#FAFAFA]">
                  Política de Privacidad
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Detalles sobre datos de Xela ID, infraestructura Firebase/Vercel, conservación y ejercicio de derechos ARCO.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 group-hover:translate-x-0.5 transition">
                Leer política <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/cookies"
              className="group flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#111113] p-5 transition hover:border-cyan-500/50"
            >
              <div>
                <ShieldCheck className="h-5 w-5 text-blue-400" />
                <h3 className="mt-3 text-base font-semibold text-[#FAFAFA]">
                  Política de Cookies
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Control granular sobre cookies técnicas esenciales, analíticas bloqueadas por defecto y preferencias guardadas.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 group-hover:translate-x-0.5 transition">
                Gestionar cookies <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/terminos"
              className="group flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#111113] p-5 transition hover:border-cyan-500/50"
            >
              <div>
                <FileText className="h-5 w-5 text-emerald-400" />
                <h3 className="mt-3 text-base font-semibold text-[#FAFAFA]">
                  Aviso Legal y Términos
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Identificación del titular (Alex Portillo, El Salvador), propiedad intelectual, licencias y condiciones comerciales.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 group-hover:translate-x-0.5 transition">
                Ver términos <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <ContactSection />
    </>
  );
}
