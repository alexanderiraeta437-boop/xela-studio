"use client";

import React, { useEffect, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { db } from "@/lib/firebase";
import { useXelaAuth } from "@/context/XelaAuthContext";

const OFFICIAL_EMAIL = "alexanderportillo403@gmail.com";
const WHATSAPP_NUMBER_DISPLAY = "(+503) 6088-4269";
const WHATSAPP_URL =
  "https://wa.me/50360884269?text=Hola%20Xela%20Studio%2C%20me%20gustar%C3%ADa%20consultar%20sobre%20sus%20aplicaciones%20o%20desarrollo%20de%20software.";

const SUBJECT_OPTIONS = [
  "Soporte App",
  "Cotización Web/App",
  "Compra de Licencia",
  "Otro",
] as const;

export function ContactSection() {
  const { user, userDoc } = useXelaAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState<string>("Cotización Web/App");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (user) {
      setName((prev) => prev || userDoc?.displayName || user.displayName || "");
      setEmail((prev) => prev || user.email || "");
    }
  }, [user, userDoc]);

  useEffect(() => {
    const handlePreselect = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail) {
        setSubject(custom.detail);
      }
    };
    window.addEventListener("xela-select-contact-subject", handlePreselect);
    return () =>
      window.removeEventListener("xela-select-contact-subject", handlePreselect);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitted(false);

    if (name.trim().length < 2) {
      setError("Por favor ingresa tu nombre.");
      return;
    }
    if (!email.trim()) {
      setError("Por favor ingresa un correo electrónico válido.");
      return;
    }
    if (message.trim().length < 8) {
      setError("Por favor describe brevemente tu consulta o proyecto.");
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "contact_messages"), {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        subject,
        message: message.trim(),
        uid: user?.uid || null,
        createdAt: serverTimestamp(),
        status: "nuevo",
      });
      setSubmitted(true);
      setMessage("");
      setPhone("");
    } catch {
      setError(
        "No pudimos enviar el mensaje en este momento. Puedes escribirnos directamente por correo o WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="border-t border-[#27272A] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Left Info Column */}
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              Canales oficiales de atención
            </span>
            <h2
              id="contacto-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
            >
              Contacto y cotizaciones
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              ¿Necesitas soporte con Duelo Extremo, Xelarm o Radio Hosanna FM, o quieres cotizar desarrollo web, aplicaciones móviles o licencias a medida? Escríbenos directamente.
            </p>

            <div className="mt-8 space-y-4">
              {/* Official Email Card */}
              <div className="rounded-2xl border border-[#27272A] bg-[#111113] p-5">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <span>Correo oficial</span>
                </div>
                <p className="mt-2 break-all text-sm font-medium text-[#FAFAFA]">
                  {OFFICIAL_EMAIL}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-cyan-500/50 hover:text-cyan-300"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Correo copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copiar correo
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
                  >
                    Abrir cliente de correo
                  </a>
                </div>
              </div>

              {/* WhatsApp Direct Card */}
              <div className="rounded-2xl border border-[#27272A] bg-[#111113] p-5">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>WhatsApp / Teléfono</span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#FAFAFA]">
                  {WHATSAPP_NUMBER_DISPLAY}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Atención directa para soporte técnico, cotizaciones y licencias.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Contactar por WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#27272A] bg-[#111113] p-6 sm:p-8"
            >
              <h3 className="text-lg font-bold text-[#FAFAFA]">
                Envíanos un mensaje directo
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Tu consulta se registra de forma segura en la nube de Xela Studio sin necesidad de iniciar sesión.
              </p>

              {submitted && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-semibold text-emerald-300">
                      ¡Mensaje enviado correctamente!
                    </p>
                    <p className="mt-0.5">
                      Recibimos tu solicitud con marca de tiempo oficial. El equipo de Xela Studio te responderá muy pronto.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="w-full rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Teléfono / WhatsApp (opcional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(+503) 0000-0000"
                    className="w-full rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Asunto / Servicio *
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500"
                  >
                    {SUBJECT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Mensaje *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntanos en qué podemos ayudarte (soporte de app, desarrollo a medida o licencias)..."
                  className="w-full resize-y rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                />
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-[11px] text-zinc-500">
                  Protegido bajo nuestra Política de Privacidad.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:opacity-50 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Enviando mensaje..." : "Enviar mensaje"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
