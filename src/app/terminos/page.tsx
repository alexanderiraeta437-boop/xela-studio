import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "Aviso Legal y Términos y Condiciones",
  description:
    "Aviso Legal, Términos de Uso de Radio Hosanna FM, Duelo Extremo y Xelarm, propiedad intelectual y condiciones comerciales de Xela Studio.",
};

export default function TerminosPage() {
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
          <Scale className="h-3.5 w-3.5" />
          <span>Marco Legal y Condiciones</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
          Aviso Legal y Términos y Condiciones
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Vigente desde Diciembre 2026 · Xela Studio | Aplicaciones y Software.
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-300">
        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            1. Identificación del responsable
          </h2>
          <p className="mt-3 text-zinc-400">
            El presente portal web y el ecosistema tecnológico{" "}
            <strong className="text-zinc-200">Xela Studio</strong> (identidad de marca{" "}
            <strong className="text-zinc-200">Xela</strong>) son desarrollados, administrados y operados por{" "}
            <strong className="text-zinc-200">Alex Portillo</strong>, con domicilio operativo en{" "}
            <strong className="text-zinc-200">El Salvador</strong>.
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-zinc-400">
            <li>
              Correo oficial:{" "}
              <a
                href="mailto:alexanderportillo403@gmail.com"
                className="text-cyan-400 underline underline-offset-2"
              >
                alexanderportillo403@gmail.com
              </a>
            </li>
            <li>Teléfono / WhatsApp oficial: (+503) 6088-4269</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            2. Reglas de uso del portal y aplicaciones
          </h2>
          <p className="mt-3 text-zinc-400">
            El acceso al portal y el uso de nuestras aplicaciones (<strong className="text-zinc-200">Radio Hosanna FM</strong>, <strong className="text-zinc-200">Duelo Extremo / Duelix</strong> y <strong className="text-zinc-200">Xelarm</strong>) implica la aceptación responsable de las siguientes normas:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-zinc-400">
            <li>
              El usuario se compromete a proporcionar información veraz al crear su cuenta <strong className="text-zinc-200">Xela ID</strong> y a mantener la confidencialidad de sus credenciales.
            </li>
            <li>
              En <strong className="text-zinc-200">Duelo Extremo</strong> queda prohibido el uso de trampas, manipulación de paquetes, automatizaciones no autorizadas o conductas abusivas contra otros jugadores. Xela Studio podrá suspender cuentas que vulneren el juego limpio.
            </li>
            <li>
              Las descargas oficiales de archivos Android APK deben realizarse únicamente desde los enlaces verificados de Xela Studio / GitHub Releases publicados en este portal.
            </li>
            <li>
              En <strong className="text-zinc-200">Xelarm</strong> y <strong className="text-zinc-200">Radio Hosanna FM</strong>, el usuario reconoce que la disponibilidad offline/online puede depender de permisos del sistema operativo y conectividad.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            3. Propiedad intelectual
          </h2>
          <p className="mt-3 text-zinc-400">
            Todos los nombres comerciales, marcas (<strong className="text-zinc-200">Xela Studio</strong>, <strong className="text-zinc-200">Xela</strong>, <strong className="text-zinc-200">Xela ID</strong>, <strong className="text-zinc-200">Duelix — Duelo Extremo</strong>, <strong className="text-zinc-200">Xelarm</strong>), logotipos, interfaces, código fuente, gráficos y activos digitales son propiedad de sus respectivos titulares y están protegidos por la normativa aplicable de propiedad intelectual. Queda prohibida su reproducción, ingeniería inversa o redistribución comercial sin autorización escrita previa.
          </p>
        </section>

        <section className="rounded-2xl border border-[#27272A] bg-[#111113] p-6">
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            4. Condiciones comerciales: cotizaciones, licencias y reembolsos
          </h2>
          <div className="mt-3 space-y-3 text-zinc-400">
            <p>
              <strong className="text-zinc-200">Cotización y desarrollo a medida:</strong> Toda solicitud de desarrollo web, móvil o software empresarial recibida por el formulario o WhatsApp recibe una propuesta formal con alcance, plazos de entrega, hitos y costo acordado antes de iniciar el proyecto.
            </p>
            <p>
              <strong className="text-zinc-200">Entrega digital y licencias de uso:</strong> Los productos digitales, códigos fuente o licencias de software se entregan electrónicamente (repositorio privado, instalador oficial o credenciales activadas) conforme a la licencia pactada (uso personal, comercial o empresarial).
            </p>
            <p>
              <strong className="text-zinc-200">Soporte técnico:</strong> Las aplicaciones oficiales cuentan con soporte de incidencias y actualizaciones de seguridad a través de nuestros canales oficiales. Para software a medida, el periodo de garantía y soporte se especifica en cada propuesta comercial.
            </p>
            <p>
              <strong className="text-zinc-200">Política de devoluciones y reembolsos:</strong> Debido a la naturaleza intangible de los productos digitales y licencias de software, no aplican devoluciones una vez entregado o activado el producto digital, salvo que exista un fallo técnico crítico atribuible a Xela Studio que no pueda ser subsanado en un plazo razonable o que el servicio aún no haya iniciado su ejecución. En proyectos a medida se liquidará únicamente la proporción de hitos efectivamente entregados.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
