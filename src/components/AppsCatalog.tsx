"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { doc, onSnapshot } from "firebase/firestore";
import {
  AlarmClock,
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Radio,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { db } from "@/lib/firebase";
import { useXelaAuth } from "@/context/XelaAuthContext";

interface DueloExtremoConfig {
  apkUrl?: string;
  latestVersion?: string;
  forceUpdate?: boolean;
}

export function AppsCatalog() {
  const { user, userDoc, enableXelarmNotification } = useXelaAuth();
  const [dueloConfig, setDueloConfig] = useState<DueloExtremoConfig | null>(null);
  const [configLoading, setConfigLoading] = useState(true);
  const [configError, setConfigError] = useState(false);
  const [xelarmLoading, setXelarmLoading] = useState(false);
  const [xelarmMessage, setXelarmMessage] = useState<string | null>(null);

  useEffect(() => {
    const configRef = doc(db, "apps_config", "duelo_extremo");
    const unsub = onSnapshot(
      configRef,
      (snap) => {
        if (snap.exists()) {
          setDueloConfig(snap.data() as DueloExtremoConfig);
          setConfigError(false);
        } else {
          setDueloConfig(null);
        }
        setConfigLoading(false);
      },
      () => {
        setConfigError(true);
        setConfigLoading(false);
      }
    );

    return () => unsub();
  }, []);

  const handleXelarmNotify = async () => {
    setXelarmMessage(null);
    setXelarmLoading(true);
    try {
      const savedDirectly = await enableXelarmNotification();
      if (savedDirectly) {
        setXelarmMessage("Listo: activamos el aviso de lanzamiento de Xelarm en tu Xela ID.");
      }
    } catch {
      setXelarmMessage("No pudimos guardar el aviso en este momento. Intenta de nuevo.");
    } finally {
      setXelarmLoading(false);
    }
  };

  const versionLabel = dueloConfig?.latestVersion ? `v${dueloConfig.latestVersion}` : "Última versión";
  const hasApkUrl = Boolean(dueloConfig?.apkUrl && dueloConfig.apkUrl.trim().length > 0);
  const isXelarmNotified = Boolean(user && userDoc?.notifyXelarm);

  return (
    <section
      id="aplicaciones"
      aria-labelledby="catalogo-heading"
      className="relative border-t border-[#27272A] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Xela Store · Catálogo de Apps</span>
            </div>
            <h2
              id="catalogo-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
            >
              Ecosistema oficial de aplicaciones
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Descarga APKs oficiales verificados en tiempo real desde la nube de Xela Studio, accede a versiones web y sincroniza tu progreso con una sola cuenta Xela ID.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#111113] px-3.5 py-2 text-xs text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>
              {configLoading
                ? "Sincronizando catálogo Firestore..."
                : configError
                  ? "Modo catálogo local (sin conexión a Firestore)"
                  : "Catálogo conectado en tiempo real"}
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* A) RADIO HOSANNA FM */}
          <article className="group flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#111113] p-6 transition hover:border-zinc-700">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#27272A] bg-white p-0.5">
                    <Image
                      src="/images/logoderadio.jpeg"
                      alt="Logo Radio Hosanna FM"
                      width={56}
                      height={56}
                      className="h-full w-full rounded-[10px] object-cover"
                    />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Disponible (Activo)
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-[#FAFAFA]">
                      Radio Hosanna FM
                    </h3>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                <span className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-zinc-300">
                  Streaming de Audio y Radio en Vivo
                </span>
                <span className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-zinc-400">
                  Web / Multiplataforma
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Emisora en línea con transmisión continua, programación cristiana y acceso multiplataforma desde navegador y dispositivos móviles.
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
                <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                <span>Lanzamiento: 17 de noviembre de 2024</span>
              </div>
            </div>

            <div className="mt-6 border-t border-[#27272A] pt-5">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href="https://radiohosannafm.free.je/?i=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
                >
                  <Radio className="h-3.5 w-3.5" />
                  Escuchar en vivo
                </a>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Disponible más adelante"
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-xs font-medium text-zinc-500"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Descargar App
                </button>
              </div>
              <p className="mt-2.5 text-center text-[11px] text-zinc-500">
                Transmisión web activa · APK disponible más adelante.
              </p>
            </div>
          </article>

          {/* B) DUELO EXTREMO */}
          <article className="group relative flex flex-col justify-between rounded-2xl border border-cyan-500/35 bg-[#111113] p-6 shadow-lg shadow-cyan-500/5 transition hover:border-cyan-400/60">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-cyan-500/30 bg-[#09090B]">
                    <Image
                      src="/images/icondejuego.png"
                      alt="Icono Duelo Extremo (Duelix)"
                      width={56}
                      height={56}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Disponible (Activo)
                      </span>
                      {dueloConfig?.forceUpdate && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                          <RefreshCw className="h-2.5 w-2.5" />
                          Actualización requerida
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-[#FAFAFA]">
                      Duelo Extremo
                    </h3>
                    <p className="text-[11px] font-medium text-cyan-400">
                      Duelix — Duelo Extremo
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                <span className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-zinc-300">
                  Videojuego Multijugador / Acción 1v1
                </span>
                <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-cyan-300">
                  Web
                </span>
                <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-blue-300">
                  Android APK
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                Juego competitivo de reflejos y combate táctico en tiempo real con salas privadas, sistema de ranking, rachas y vinculación con Xela ID.
              </p>

              <div className="mt-5 space-y-1.5 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Lanzamiento: 25 de noviembre de 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>
                    Versión oficial:{" "}
                    <strong className="text-zinc-200">
                      {configLoading ? "Consultando..." : versionLabel}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#27272A] pt-5">
              <a
                href="https://xela-omega.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-2.5 text-xs font-semibold text-[#FAFAFA] transition hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Jugar en Web
              </a>

              {hasApkUrl ? (
                <a
                  href={dueloConfig?.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  Descargar APK ({versionLabel})
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  {configLoading
                    ? "Cargando enlace APK..."
                    : `Descargar APK (${versionLabel} no publicada aún)`}
                </button>
              )}
            </div>
          </article>

          {/* C) XELARM */}
          <article className="group flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#111113] p-6 transition hover:border-zinc-700">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-400">
                    <AlarmClock className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-300">
                      <Clock className="h-3 w-3" />
                      Próximamente (En desarrollo)
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-[#FAFAFA]">Xelarm</h3>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                <span className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-zinc-300">
                  Productividad y Alarmas Inteligentes
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-zinc-400">
                  <WifiOff className="h-3 w-3" />
                  Android APK Offline + Web
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Asistente de tiempo todo-en-uno (alarma, cronómetro, calendario y recordatorios por lenguaje natural como{" "}
                <span className="italic text-zinc-300">
                  &ldquo;el martes 27 de diciembre compraré tomates&rdquo;
                </span>
                ). Funciona sin internet en Android APK con alertas sonoras y vibración personalizada, y sincroniza avisos pendientes en la web mediante Xela ID.
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-zinc-400">
                <Calendar className="h-3.5 w-3.5 text-blue-400" />
                <span>Lanzamiento oficial: 31 de diciembre de 2026</span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#27272A] pt-5">
              <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-2 text-xs font-medium text-zinc-300">
                <Calendar className="h-3.5 w-3.5 text-blue-400" />
                Disponible el 31 Dic 2026
              </div>

              {isXelarmNotified ? (
                <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Aviso activado en tu Xela ID
                </div>
              ) : (
                <button
                  type="button"
                  disabled={xelarmLoading}
                  onClick={handleXelarmNotify}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 hover:text-white disabled:opacity-50"
                >
                  <Bell className="h-3.5 w-3.5" />
                  {xelarmLoading ? "Guardando..." : "Notificarme con mi Xela ID"}
                </button>
              )}

              {xelarmMessage && (
                <p className="text-center text-[11px] text-cyan-300">{xelarmMessage}</p>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
