"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, UserCheck, UserCircle2, X } from "lucide-react";
import { useXelaAuth } from "@/context/XelaAuthContext";

const navLinks = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#aplicaciones", label: "Aplicaciones" },
  { href: "/#legal", label: "Legal" },
  { href: "/#contacto", label: "Contacto" },
];

export function Navbar() {
  const { user, userDoc, loading, openAuthModal } = useXelaAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const displayName = userDoc?.displayName || user?.displayName || "Mi Cuenta";

  return (
    <header className="sticky top-0 z-40 border-b border-[#27272A]/80 bg-[#09090B]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link href="/#inicio" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-black transition group-hover:border-cyan-500/60">
            <Image
              src="/images/logo-xela.png"
              alt="Logo Xela Studio"
              width={26}
              height={26}
              className="h-6 w-6 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#FAFAFA] sm:text-base">
              Xela Studio
            </span>
            <span className="hidden text-[10px] font-medium tracking-wider text-zinc-500 uppercase sm:block">
              Aplicaciones y Software
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-400 transition hover:text-[#FAFAFA]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openAuthModal("login")}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white sm:text-sm"
          >
            {user ? (
              <>
                {user.photoURL ? (
                  <Image
                    src={user.photoURL}
                    alt={displayName}
                    width={16}
                    height={16}
                    className="h-4 w-4 rounded-full object-cover"
                  />
                ) : (
                  <UserCheck className="h-4 w-4 text-emerald-400" />
                )}
                <span className="max-w-[110px] truncate">{displayName}</span>
              </>
            ) : (
              <>
                <UserCircle2 className="h-4 w-4" />
                <span>Xela ID</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex items-center justify-center rounded-lg border border-[#27272A] bg-[#111113] p-2 text-zinc-300 transition hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#27272A] bg-[#09090B] px-4 py-4 md:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-[#111113] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
