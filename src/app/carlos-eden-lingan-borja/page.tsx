import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario legal, fundador y responsable editorial de QueEnchufeLlevo.com, nuestra misión viajera y contacto directo.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] bg-[#f2c598] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#162130] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f2c598]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
              {LEGAL_OWNER.name}
            </h1>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#243245]">
              Fundador, propietario legal y responsable editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita la titularidad real y transparente del proyecto en cumplimiento con las directrices de calidad E-E-A-T de Google, los requisitos editoriales de Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e6d7c6] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#162130] sm:text-3xl">
              Por qué Charlie Lingan creó {SITE_DOMAIN}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#243245]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido profesionalmente como <strong>Charlie Lingan</strong>) y lancé <strong>{SITE_DOMAIN}</strong> con un propósito muy claro y cercano: evitar que cualquier viajero hispanohablante llegue a su hotel en otro continente sin poder cargar el móvil o el portátil, o peor aún, que queme un secador, una plancha de pelo o un equipo médico por confundir un simple adaptador de clavija con un convertidor de voltaje.
            </p>
            <p className="text-[15px] leading-relaxed text-[#243245]">
              Al preparar un viaje desde España o Latinoamérica hacia destinos como Reino Unido, Japón, Estados Unidos, Suiza, Italia, Brasil, Sudáfrica o el Sudeste Asiático, la información online suele ser contradictoria o incompleta. Por eso diseñamos una herramienta interactiva para más de 195 países, guías eléctricas país por país y comparativas honestas de adaptadores universales GaN, convertidores de onda pura, power banks aptas para avión y accesorios reales disponibles en Amazon España y Amazon USA/Latinoamérica.
            </p>
            <p className="text-[15px] leading-relaxed text-[#243245]">
              Si deseas conocer más sobre mi trabajo digital, otros proyectos editoriales y mi trayectoria profesional, puedes visitar mi sitio web oficial en{" "}
              <a
                href="https://charlielingan.com"
                className="font-extrabold text-[#d95d39] underline decoration-[#d95d39]/60 underline-offset-4 hover:text-[#162130]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e6d7c6] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#162130]">
              Trayectoria y Respaldo Empresarial
            </h2>
            <p className="text-[15px] leading-relaxed text-[#243245]">
              Más allá de construir portales especializados de utilidad práctica para lectores en español, respaldo este trabajo con experiencia real en emprendimiento, comercio electrónico y operaciones empresariales a través de mis proyectos propios:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#e6d7c6] bg-[#faf5ee] p-5">
                <p className="font-display text-lg font-black text-[#162130]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3a495c]">
                  Proyecto especializado en comercio electrónico, desarrollo de marca y atención directa al consumidor.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e6d7c6] bg-[#faf5ee] p-5">
                <p className="font-display text-lg font-black text-[#162130]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3a495c]">
                  Iniciativa comercial centrada en experiencia de compra digital, catálogo curado y crecimiento orgánico.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e6d7c6] bg-[#faf5ee] p-5">
                <p className="font-display text-lg font-black text-[#162130]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3a495c]">
                  Respaldo empresarial enfocado en estándares de calidad operativa, logística y servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#162130] p-7 sm:p-9 text-[#faf5ee] space-y-4">
            <h2 className="font-display text-2xl font-black text-white">
              Contacto Directo y Responsabilidad Editorial
            </h2>
            <p className="text-sm leading-relaxed text-[#d9e1eb]">
              Si tienes alguna duda sobre el enchufe o voltaje de tu próximo destino, detectas algún dato técnico que convenga actualizar o quieres comunicarte directamente conmigo sobre cualquier aspecto editorial o legal de <strong>{SITE_DOMAIN}</strong>, puedes escribirme a:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#f2c598] px-6 py-3 text-sm font-black text-[#162130] hover:bg-white transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Ver Metodología Editorial
              </Link>
              <Link
                href="/aviso-afiliados-amazon/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Aviso de Afiliados Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
