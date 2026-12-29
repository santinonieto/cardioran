import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { clinica, doctor, ergometria, fotos, servicios, whatsappTurno } from "@/lib/data";
import Faq from "../components/Faq";
import Reveal from "../components/Reveal";
import { WhatsAppIcon } from "../components/WhatsAppButton";

const titulo = `Ergometría en Concepción, Tucumán | ${clinica.nombre}`;
const descripcion =
  "Ergometría (prueba de esfuerzo) en Concepción, Tucumán, con el Dr. Ramiro Nieto. Dura unos 30 minutos y te llevás el informe en el momento. Pedí tu turno.";

export const metadata: Metadata = {
  title: { absolute: titulo },
  description: descripcion,
  // Propio: si no, hereda el canonical "/" del layout y Google la toma como copia del inicio.
  alternates: { canonical: "/ergometria" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: `${clinica.sitio}/ergometria`,
    siteName: clinica.nombre,
    title: titulo,
    description: descripcion,
    images: [{ url: "/imagenes/og.jpg", width: 1200, height: 630, alt: titulo }],
  },
};

const servicio = servicios.find((s) => s.slug === "ergometria")!;

function BotonTurno() {
  return (
    <a
      href={whatsappTurno(servicio)}
      target="_blank"
      rel="noopener noreferrer"
      data-estudio={servicio.slug}
      className="inline-flex items-center gap-2.5 rounded-full bg-wa-500 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-wa-600"
    >
      <WhatsAppIcon className="h-5 w-5" />
      Pedí tu turno por WhatsApp
    </a>
  );
}

export default function ErgometriaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Prueba de esfuerzo
          </p>
          <h1 className="mt-2 text-4xl font-extrabold text-ink-900">
            Ergometría en Concepción, Tucumán
          </h1>
          <p className="mt-4 text-lg text-slate-600">{ergometria.bajada}</p>
          <div className="mt-8">
            <BotonTurno />
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-100 shadow-sm">
          <Image
            src={fotos.ergometria.src}
            alt={fotos.ergometria.alt}
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
            style={{ objectPosition: "50% 62%" }}
          />
        </div>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-ink-900">¿Qué es y para qué sirve?</h2>
          <p className="mt-3 text-slate-600">{ergometria.queEs}</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-ink-900">¿Cuándo se pide?</h2>
          <ul className="mt-3 space-y-2 text-slate-600">
            {ergometria.cuando.map((c) => (
              <li key={c} className="flex gap-2">
                <span aria-hidden="true" className="text-brand-500">
                  •
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold text-ink-900">¿Cómo se hace?</h2>
        <Reveal className="mt-8 grid gap-6 sm:grid-cols-3">
          {ergometria.pasos.map((p, i) => (
            <div key={p.titulo} className="rounded-2xl bg-brand-50 p-6">
              <span className="text-3xl font-extrabold text-brand-500">{i + 1}</span>
              <h3 className="mt-3 font-semibold text-ink-900">{p.titulo}</h3>
              <p className="mt-2 text-sm text-slate-600">{p.texto}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold text-ink-900">¿Cómo prepararte?</h2>
        <Reveal className="mt-8 grid gap-6 sm:grid-cols-2">
          {ergometria.preparacion.map((p) => (
            <div
              key={p.titulo}
              className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700"
              >
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-ink-900">{p.titulo}</h3>
                <p className="mt-1 text-sm text-slate-600">{p.texto}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="mt-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-ink-900">
          Preguntas frecuentes
        </h2>
        <Faq items={ergometria.preguntas} />
        <p className="mt-6 text-center text-sm">
          <Link
            href="/servicios#obras-sociales"
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            Ver obras sociales y prepagas →
          </Link>
        </p>
      </div>

      <div className="mt-16 rounded-3xl bg-brand-50 px-8 py-12 text-center">
        <h2 className="text-2xl font-bold text-ink-900">Quién la realiza</h2>
        <p className="mt-3 text-slate-600">
          <Link href="/nosotros" className="font-semibold text-brand-700 hover:underline">
            {doctor.nombre}
          </Link>
          , {doctor.especialidad.toLowerCase()}
          <br />
          {doctor.matricula}
        </p>
        <p className="mt-5 text-slate-600">
          {clinica.direccion}
          {clinica.horarios.map((h) => (
            <span key={h.dias} className="block">
              {h.dias}: {h.horas}
            </span>
          ))}
        </p>
        <div className="mt-7">
          <BotonTurno />
        </div>
      </div>
    </div>
  );
}
