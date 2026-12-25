import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular legal y canal oficial de contacto de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#f2c598] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            Aviso Legal y Contacto
          </h1>
        </div>

        <div className="rounded-3xl border border-[#e6d7c6] bg-white p-7 sm:p-9 space-y-4 text-[15px] leading-relaxed text-[#243245]">
          <p>
            En cumplimiento con la normativa vigente de transparencia digital y servicios de la sociedad de la información, se informa de que el dominio <strong>{SITE_DOMAIN}</strong> pertenece legalmente a:
          </p>
          <ul className="space-y-2 rounded-2xl bg-[#faf5ee] p-5 text-sm">
            <li>
              <strong>Propietario y Responsable Editorial:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#162130]">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Correo electrónico oficial:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#d95d39] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
            <li>
              <strong>Dominio:</strong> {SITE_DOMAIN}
            </li>
          </ul>
          <p>
            Para consultas editoriales, correcciones técnicas, derechos de autor o comunicaciones legales, escribe directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#d95d39] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
