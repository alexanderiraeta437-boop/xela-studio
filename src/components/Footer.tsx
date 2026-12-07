"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Cookie, ShieldCheck } from "lucide-react";

export function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new Event("xela-open-cookie-settings"));
  };

  return (
    <footer className="border-t border-[#27272A] bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand column */}
          <div className="md:col-span-2">
            <Link href="/#inicio" className="inline-flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-black">
                <Image
                  src="/images/logo-xela.png"
                  alt="Xela Studio"
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              </div>
              <span className="text-base font-bold text-[#FAFAFA]">Xela Studio</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
              Estudio tecnológico dedicado al diseño, desarrollo y distribución de aplicaciones móviles, videojuegos competitivos, software a medida y plataformas en la nube. Operado por Alex Portillo desde El Salvador.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-3 py-1 text-xs text-zinc-300">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
              <span>Conexión cifrada SSL/HTTPS · Ecosistema Xela ID</span>
            </div>
          </div>

          {/* Ecosystem */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Ecosistema
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/#aplicaciones" className="transition hover:text-cyan-400">
                  Xela Store / Catálogo de Apps
                </Link>
              </li>
              <li>
                <Link href="/#aplicaciones" className="transition hover:text-cyan-400">
                  Duelo Extremo (Duelix)
                </Link>
              </li>
              <li>
                <Link href="/#aplicaciones" className="transition hover:text-cyan-400">
                  Radio Hosanna FM
                </Link>
              </li>
              <li>
                <Link href="/#aplicaciones" className="transition hover:text-cyan-400">
                  Xelarm (31 Dic 2026)
                </Link>
              </li>
              <li>
                <Link href="/#contacto" className="transition hover:text-cyan-400">
                  Contacto y Cotizaciones
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Información Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/privacidad" className="transition hover:text-cyan-400">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="transition hover:text-cyan-400">
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="transition hover:text-cyan-400">
                  Aviso Legal y Términos
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="inline-flex items-center gap-1.5 text-left transition hover:text-cyan-400"
                >
                  <Cookie className="h-3.5 w-3.5" />
                  Configurar Cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#27272A] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Xela Studio — Alex Portillo. Todos los derechos reservados.</p>
          <p>El Salvador · Infraestructura segura con Firebase & Vercel</p>
        </div>
      </div>
    </footer>
  );
}
