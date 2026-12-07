"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  Gamepad2,
  KeyRound,
  LogOut,
  Mail,
  ShieldAlert,
  Sparkles,
  Trash2,
  User as UserIcon,
  X,
} from "lucide-react";
import { useXelaAuth } from "@/context/XelaAuthContext";

function getInitials(name?: string | null, email?: string | null): string {
  const source = (name || email || "X").trim();
  const parts = source.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function XelaIdModal() {
  const {
    user,
    userDoc,
    modalOpen,
    modalTab,
    pendingXelarmNotify,
    closeAuthModal,
    setModalTab,
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    resetPassword,
    logout,
    enableXelarmNotification,
    requestArcoDeletion,
    mapFirebaseError,
  } = useXelaAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);
  const [confirmArco, setConfirmArco] = useState(false);

  if (!modalOpen) return null;

  const resetFeedback = () => {
    setError(null);
    setSuccessMsg(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setSubmitting(true);
    try {
      await loginWithEmail(email, password);
      setPassword("");
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    if (fullName.trim().length < 2) {
      setError("Ingresa tu nombre completo para crear tu Xela ID.");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    setSubmitting(true);
    try {
      await registerWithEmail(fullName, email, password);
      setPassword("");
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    if (!email.trim()) {
      setError("Ingresa tu correo electrónico para enviarte el enlace de recuperación.");
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword(email);
      setSuccessMsg(
        "Hemos enviado un enlace de recuperación a tu correo. Revisa también tu carpeta de spam."
      );
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    resetFeedback();
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyUid = async () => {
    if (!user?.uid) return;
    try {
      await navigator.clipboard.writeText(user.uid);
      setCopiedUid(true);
      setTimeout(() => setCopiedUid(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleNotifyXelarm = async () => {
    resetFeedback();
    setSubmitting(true);
    try {
      await enableXelarmNotification();
      setSuccessMsg("Aviso de lanzamiento de Xelarm activado en tu Xela ID.");
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleArcoRequest = async () => {
    resetFeedback();
    setSubmitting(true);
    try {
      await requestArcoDeletion();
      setConfirmArco(false);
      setSuccessMsg(
        "Solicitud ARCO registrada. Para eliminación definitiva inmediata también puedes escribir a alexanderportillo403@gmail.com."
      );
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    resetFeedback();
    setSubmitting(true);
    try {
      await logout();
      setConfirmArco(false);
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const hasDueloStats =
    userDoc &&
    (typeof userDoc.wins === "number" ||
      typeof userDoc.rating === "number" ||
      typeof userDoc.coins === "number" ||
      typeof userDoc.streak === "number");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="xela-id-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#27272A] bg-[#111113] p-6 shadow-2xl">
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Cerrar ventana Xela ID"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pr-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#27272A] bg-[#09090B]">
            <Image
              src="/images/logo-xela.png"
              alt="Xela Studio"
              width={28}
              height={28}
              className="h-7 w-7 rounded object-contain"
            />
          </div>
          <div>
            <h2 id="xela-id-modal-title" className="text-lg font-bold text-[#FAFAFA]">
              {user ? "Mi Xela ID" : "Cuenta Única Xela ID"}
            </h2>
            <p className="text-xs text-zinc-400">
              {user
                ? "Ecosistema unificado de Xela Studio"
                : "Sincroniza Duelo Extremo, Xelarm y descargas oficiales"}
            </p>
          </div>
        </div>

        {pendingXelarmNotify && !user && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-xs text-cyan-200">
            <Bell className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
            <span>
              Inicia sesión o crea tu Xela ID para guardar automáticamente tu aviso de lanzamiento de <strong>Xelarm</strong> (31 Dic 2026).
            </span>
          </div>
        )}

        {error && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs leading-relaxed text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {user ? (
          /* Authenticated Panel: Mi Xela ID */
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3.5 rounded-xl border border-[#27272A] bg-[#09090B] p-4">
              {user.photoURL ? (
                <Image
                  src={user.photoURL}
                  alt={user.displayName || "Avatar"}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full border border-[#27272A] object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-sm font-bold text-white">
                  {getInitials(userDoc?.displayName || user.displayName, user.email)}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#FAFAFA]">
                  {userDoc?.displayName || user.displayName || "Usuario Xela"}
                </p>
                <p className="truncate text-xs text-zinc-400">{user.email}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="truncate rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    UID: {user.uid}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUid}
                    title="Copiar UID"
                    className="rounded p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-cyan-400"
                  >
                    {copiedUid ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Duelo Extremo Link Status */}
            <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="h-4 w-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-zinc-100">
                    Vinculación con Duelo Extremo
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Sincronizado
                </span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                {hasDueloStats
                  ? "Perfil de jugador detectado. Tus estadísticas, monedas y progreso se conservan intactos."
                  : "Tu Xela ID está listo para guardar progreso, ranking y salas privadas en Duelo Extremo."}
              </p>
              {hasDueloStats && (
                <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                  {typeof userDoc?.wins === "number" && (
                    <div className="rounded-lg border border-zinc-800 bg-[#111113] p-2">
                      <p className="text-[10px] text-zinc-500">Victorias</p>
                      <p className="text-xs font-bold text-white">{userDoc.wins}</p>
                    </div>
                  )}
                  {typeof userDoc?.rating === "number" && (
                    <div className="rounded-lg border border-zinc-800 bg-[#111113] p-2">
                      <p className="text-[10px] text-zinc-500">Ranking</p>
                      <p className="text-xs font-bold text-cyan-400">{userDoc.rating}</p>
                    </div>
                  )}
                  {typeof userDoc?.coins === "number" && (
                    <div className="rounded-lg border border-zinc-800 bg-[#111113] p-2">
                      <p className="text-[10px] text-zinc-500">Monedas</p>
                      <p className="text-xs font-bold text-amber-400">{userDoc.coins}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Xelarm Notification Status */}
            <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-blue-400" />
                  <span className="text-xs font-semibold text-zinc-100">
                    Lanzamiento Xelarm (31 Dic 2026)
                  </span>
                </div>
                {userDoc?.notifyXelarm ? (
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium text-cyan-300">
                    Aviso activado
                  </span>
                ) : null}
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                {userDoc?.notifyXelarm
                  ? "Recibirás notificación en tu correo vinculado cuando Xelarm esté disponible."
                  : "Activa el aviso anticipado para recibir el enlace oficial en el lanzamiento."}
              </p>
              {!userDoc?.notifyXelarm && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleNotifyXelarm}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 disabled:opacity-50"
                >
                  <Bell className="h-3.5 w-3.5" />
                  Notificarme con mi Xela ID
                </button>
              )}
            </div>

            {/* ARCO Rights / Deletion Option */}
            <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-zinc-400" />
                  <span className="text-xs font-semibold text-zinc-200">
                    Privacidad y Derechos ARCO
                  </span>
                </div>
                <Link
                  href="/privacidad"
                  onClick={closeAuthModal}
                  className="text-[11px] text-cyan-400 hover:underline"
                >
                  Ver política
                </Link>
              </div>

              {userDoc?.arcoDeletionRequested ? (
                <p className="mt-2 text-xs text-amber-300">
                  Ya registraste una solicitud de eliminación/revisión ARCO. Nuestro equipo la procesará a la brevedad.
                </p>
              ) : !confirmArco ? (
                <button
                  type="button"
                  onClick={() => setConfirmArco(true)}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-zinc-400 transition hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Solicitar eliminación de cuenta y datos (ARCO)
                </button>
              ) : (
                <div className="mt-2.5 space-y-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3">
                  <p className="text-[11px] text-red-200">
                    ¿Confirmas que deseas solicitar la eliminación de tus datos y cuenta Xela ID?
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleArcoRequest}
                      className="rounded-md bg-red-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-red-500 disabled:opacity-50"
                    >
                      Confirmar solicitud
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmArco(false)}
                      className="rounded-md border border-zinc-700 px-3 py-1.5 text-[11px] text-zinc-300 hover:bg-zinc-800"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={handleLogout}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
            >
              <LogOut className="h-4 w-4" />
              Cerrar Sesión
            </button>
          </div>
        ) : (
          /* Unauthenticated Tabs & Forms */
          <div className="mt-5">
            {modalTab !== "reset" && (
              <div className="grid grid-cols-2 rounded-xl border border-[#27272A] bg-[#09090B] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setModalTab("login");
                    resetFeedback();
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    modalTab === "login"
                      ? "bg-[#111113] text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModalTab("register");
                    resetFeedback();
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    modalTab === "register"
                      ? "bg-[#111113] text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  Crear Xela ID
                </button>
              </div>
            )}

            {modalTab !== "reset" && (
              <>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleGoogle}
                  className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#27272A] bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200 disabled:opacity-60"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  Continuar con Google
                </button>

                <div className="my-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#27272A]" />
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500">
                    o con tu correo
                  </span>
                  <div className="h-px flex-1 bg-[#27272A]" />
                </div>
              </>
            )}

            {modalTab === "login" && (
              <form onSubmit={handleLogin} className="space-y-3.5">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full rounded-xl border border-[#27272A] bg-[#09090B] py-2.5 pl-9 pr-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs font-medium text-zinc-300">Contraseña</label>
                    <button
                      type="button"
                      onClick={() => {
                        setModalTab("reset");
                        resetFeedback();
                      }}
                      className="text-[11px] text-cyan-400 hover:underline"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#27272A] bg-[#09090B] py-2.5 pl-9 pr-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:opacity-50"
                >
                  {submitting ? "Iniciando sesión..." : "Iniciar sesión"}
                </button>
              </form>
            )}

            {modalTab === "register" && (
              <form onSubmit={handleRegister} className="space-y-3.5">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Nombre completo
                  </label>
                  <div className="relative">
                    <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ej. Alex Portillo"
                      className="w-full rounded-xl border border-[#27272A] bg-[#09090B] py-2.5 pl-9 pr-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full rounded-xl border border-[#27272A] bg-[#09090B] py-2.5 pl-9 pr-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Contraseña (mín. 6 caracteres)
                  </label>
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#27272A] bg-[#09090B] py-2.5 pl-9 pr-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                    />
                  </div>
                </div>

                <p className="text-[11px] leading-relaxed text-zinc-400">
                  Al crear tu cuenta Xela ID aceptas nuestros{" "}
                  <Link
                    href="/terminos"
                    onClick={closeAuthModal}
                    className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
                  >
                    Términos y Condiciones
                  </Link>{" "}
                  y la{" "}
                  <Link
                    href="/privacidad"
                    onClick={closeAuthModal}
                    className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
                  >
                    Política de Privacidad
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:opacity-50"
                >
                  {submitting ? "Creando Xela ID..." : "Crear Xela ID"}
                </button>
              </form>
            )}

            {modalTab === "reset" && (
              <form onSubmit={handleReset} className="mt-4 space-y-3.5">
                <p className="text-xs leading-relaxed text-zinc-400">
                  Ingresa el correo asociado a tu Xela ID y te enviaremos un enlace para restablecer tu contraseña.
                </p>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full rounded-xl border border-[#27272A] bg-[#09090B] py-2.5 pl-9 pr-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-500"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
                >
                  {submitting ? "Enviando..." : "Enviar enlace de recuperación"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModalTab("login");
                    resetFeedback();
                  }}
                  className="w-full text-center text-xs text-zinc-400 hover:text-white"
                >
                  Volver a Iniciar sesión
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
