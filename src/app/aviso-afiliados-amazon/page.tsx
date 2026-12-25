import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Información transparente sobre la participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y Amazon Estados Unidos/Latinoamérica.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#f2c598] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-3 text-sm text-[#243245]">
            Titular: <strong>{LEGAL_OWNER.name}</strong> · {LEGAL_OWNER.address} · {LEGAL_OWNER.email}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d7c6] bg-white p-7 sm:p-9 space-y-4 text-[15px] leading-relaxed text-[#243245]">
          <p>
            <strong>{SITE_DOMAIN}</strong> ({SITE_NAME}), propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#162130]">
              {LEGAL_OWNER.name}
            </Link>
            , participa en el Programa de Afiliados de Amazon EU (España — <code>amazon.es</code>, ID de rastreo <code>charlielingan-21</code>) y en el Programa de Afiliados de Amazon Services LLC (Estados Unidos y Latinoamérica — <code>amazon.com</code>, ID de rastreo <code>charlielingan-20</code>), programas de publicidad para afiliados diseñados para ofrecer a sitios web un modo de obtener comisiones por publicidad al incluir enlaces hacia Amazon.
          </p>
          <p>
            <strong>En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
          </p>
          <h2 className="font-display text-xl font-black text-[#162130] pt-2">
            ¿Cómo te afecta como lector?
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>El precio que pagas en Amazon es exactamente el mismo; nunca hay recargos ni costes ocultos por acceder desde nuestros enlaces.</li>
            <li>Todos los enlaces comerciales hacia Amazon están marcados técnicamente con el atributo <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las directrices oficiales de Google.</li>
            <li>Los precios, disponibilidad, reseñas y especificaciones pueden variar en Amazon en cualquier momento; verifica siempre los datos vigentes en la ficha del vendedor antes de confirmar tu compra.</li>
          </ul>
          <p className="text-xs text-[#5d6c7e] pt-2">
            Amazon y el logotipo de Amazon son marcas registradas de Amazon.com, Inc. o de sus filiales. Contacto legal:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
