import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contacto y Cotizaciones",
  description:
    "Contacta con Xela Studio para soporte de aplicaciones, cotizaciones de desarrollo web/móvil o compra de licencias.",
};

export default function ContactoPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-cyan-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al inicio
        </Link>
      </div>
      <ContactSection />
    </div>
  );
}
