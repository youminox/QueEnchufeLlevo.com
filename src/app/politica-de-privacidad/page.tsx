import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de Privacidad, cookies, analítica, Google AdSense, enlaces de Amazon Afiliados y chat online de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaDePrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#f2c598] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 text-sm text-[#243245]">
            Última actualización: 25 de diciembre de 2026 · Responsable: {LEGAL_OWNER.name}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d7c6] bg-white p-7 sm:p-9 space-y-4 text-[15px] leading-relaxed text-[#243245]">
          <h2 className="font-display text-xl font-black text-[#162130]">1. Responsable del Tratamiento</h2>
          <p>
            El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#162130]">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#d95d39] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-black text-[#162130]">2. Datos Recopilados y Finalidad</h2>
          <p>
            No exigimos registro para consultar nuestras guías ni usar la calculadora de enchufes. Al utilizar el chat online de asistencia, únicamente registramos de forma seudonimizada el identificador técnico de sesión y las consultas enviadas con el fin exclusivo de responder tus dudas sobre enchufes, voltajes y adaptadores de viaje y mejorar la calidad de las respuestas. También guardamos en el almacenamiento local de tu navegador tu preferencia de tienda Amazon (España o USA/Latam).
          </p>

          <h2 className="font-display text-xl font-black text-[#162130]">3. Publicidad (Google AdSense) y Enlaces de Afiliados</h2>
          <p>
            {SITE_DOMAIN} puede mostrar anuncios servidos por Google AdSense. Proveedores terceros, incluido Google, utilizan cookies para publicar anuncios basados en visitas anteriores del usuario a este u otros sitios web. Puedes gestionar o inhabilitar la publicidad personalizada en la configuración de anuncios de Google. Asimismo, al hacer clic en enlaces de afiliado hacia Amazon (`amazon.es` o `amazon.com`), Amazon aplica sus propias políticas de privacidad y cookies.
          </p>

          <h2 className="font-display text-xl font-black text-[#162130]">4. Derechos del Usuario</h2>
          <p>
            Puedes solicitar acceso, rectificación o eliminación de cualquier consulta asociada a tu contacto escribiendo directamente a{" "}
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
