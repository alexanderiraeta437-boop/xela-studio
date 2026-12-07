import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de Privacidad de Xela Studio: datos personales recopilados, finalidad, conservación, infraestructura Firebase y Vercel, y derechos ARCO.",
};

export default function PrivacidadPage() {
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
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Privacidad y Protección de Datos</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
          Política de Privacidad
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Última actualización: Diciembre 2026 · Responsable: Xela Studio (Alex Portillo, El Salvador).
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-300">
        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            1. Datos personales que recopilamos
          </h2>
          <p className="mt-3 text-zinc-400">
            En Xela Studio recopilamos únicamente los datos estrictamente necesarios para operar tu cuenta única{" "}
            <strong className="text-zinc-200">Xela ID</strong>, brindarte soporte y sincronizar nuestros servicios:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-zinc-400">
            <li>
              <strong className="text-zinc-200">Nombre completo:</strong> proporcionado al registrarte, iniciar sesión con Google o enviar una consulta.
            </li>
            <li>
              <strong className="text-zinc-200">Correo electrónico:</strong> utilizado como credencial principal de autenticación, recuperación de contraseña, soporte y avisos autorizados (como el lanzamiento de Xelarm).
            </li>
            <li>
              <strong className="text-zinc-200">Teléfono (opcional):</strong> recopilado exclusivamente si decides incluirlo voluntariamente en el formulario de contacto, cotización o soporte técnico.
            </li>
            <li>
              <strong className="text-zinc-200">Identificador único de cuenta Xela ID (UID):</strong> código técnico asignado por nuestro sistema de autenticación para vincular tus preferencias y progreso entre nuestras aplicaciones (como Duelo Extremo y Xelarm).
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            2. Finalidad del tratamiento
          </h2>
          <p className="mt-3 text-zinc-400">Tus datos personales se utilizan exclusivamente para:</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-zinc-400">
            <li>Gestión, creación, autenticación y seguridad de tu cuenta Xela ID.</li>
            <li>Sincronización de perfil, rankings, progreso y recordatorios entre las aplicaciones del ecosistema Xela Studio.</li>
            <li>Atención de consultas técnicas, cotizaciones de software a medida, gestión de licencias y soporte al usuario.</li>
            <li>Envío de comunicaciones autorizadas expresamente por ti (por ejemplo, notificación de lanzamiento de Xelarm).</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            3. Tiempo de conservación
          </h2>
          <p className="mt-3 text-zinc-400">
            Conservaremos tus datos personales mientras tu cuenta{" "}
            <strong className="text-zinc-200">Xela ID</strong> permanezca activa o durante el plazo legal y operativo necesario para atender tus consultas de soporte, cotizaciones o cumplimiento de obligaciones contractuales. Una vez solicitada la eliminación de la cuenta, los datos serán suprimidos o anonimizados de forma segura conforme a los plazos técnicos razonables.
          </p>
        </section>

        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            4. Terceros e infraestructura tecnológica
          </h2>
          <p className="mt-3 text-zinc-400">
            <strong className="text-zinc-200">Xela Studio NO vende, alquila ni comercializa tus datos personales a terceros.</strong>{" "}
            Para el funcionamiento seguro del portal y sus aplicaciones utilizamos únicamente proveedores de infraestructura tecnológica estrictamente necesarios:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-zinc-400">
            <li>
              <strong className="text-zinc-200">Google Firebase (Authentication y Cloud Firestore):</strong> autenticación segura, inicio de sesión con Google y almacenamiento cifrado de perfiles y mensajes de contacto.
            </li>
            <li>
              <strong className="text-zinc-200">Vercel:</strong> alojamiento web de alta disponibilidad con cifrado HTTPS/SSL y entrega global de contenido.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-cyan-500/30 bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            5. Derechos del usuario (ARCO: Acceso, Rectificación, Cancelación y Oposición)
          </h2>
          <p className="mt-3 text-zinc-400">
            Tienes control total sobre tus datos personales y puedes ejercer en cualquier momento tus derechos de acceso, rectificación, actualización, cancelación/eliminación total u oposición mediante dos vías directas:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-zinc-400">
            <li>
              <strong className="text-zinc-200">Desde tu perfil &ldquo;Mi Xela ID&rdquo;:</strong> inicia sesión en el botón superior <strong className="text-zinc-200">Xela ID</strong> y utiliza la opción{" "}
              <em>&ldquo;Solicitar eliminación de cuenta y datos (ARCO)&rdquo;</em>.
            </li>
            <li>
              <strong className="text-zinc-200">Por correo electrónico directo:</strong> escríbenos a{" "}
              <a
                href="mailto:alexanderportillo403@gmail.com?subject=Solicitud%20ARCO%20-%20Xela%20Studio"
                className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
              >
                alexanderportillo403@gmail.com
              </a>{" "}
              indicando tu nombre y el correo asociado a tu Xela ID para procesar el acceso, rectificación o eliminación completa.
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
}
