import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso — ${SITE_DOMAIN}`,
  description: `Condiciones generales de uso, descargo de responsabilidad eléctrica y propiedad intelectual de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosYCondicionesPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#f2c598] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            Términos y Condiciones
          </h1>
          <p className="mt-2 text-sm text-[#243245]">
            Titular: {LEGAL_OWNER.name} · {LEGAL_OWNER.address}
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d7c6] bg-white p-7 sm:p-9 space-y-4 text-[15px] leading-relaxed text-[#243245]">
          <h2 className="font-display text-xl font-black text-[#162130]">1. Objeto y Aceptación</h2>
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#162130]">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (domiciliado en {LEGAL_OWNER.address}, correo {LEGAL_OWNER.email}), implica la aceptación plena de estos términos de uso.
          </p>

          <h2 className="font-display text-xl font-black text-[#162130]">2. Uso Informativo y Seguridad Eléctrica</h2>
          <p>
            Las guías por país, la calculadora de compatibilidad y las comparativas de productos tienen carácter estrictamente informativo. Antes de conectar cualquier aparato eléctrico en el extranjero, el usuario es responsable de comprobar directamente la placa técnica impresa en su dispositivo (voltaje en V, frecuencia en Hz y potencia en W) y seguir las instrucciones del fabricante. En especial, aparatos térmicos o médicos (secadores, rizadores, planchas, equipos CPAP) deben verificarse siempre contra la red local del alojamiento.
          </p>

          <h2 className="font-display text-xl font-black text-[#162130]">3. Propiedad Intelectual y Enlaces Externos</h2>
          <p>
            Todos los textos, tablas, ilustraciones vectoriales y estructura de {SITE_DOMAIN} están protegidos por derechos de autor. {SITE_DOMAIN} no gestiona pedidos, envíos ni garantías de productos comprados en tiendas externas como Amazon; cualquier reclamación comercial corresponde directamente al vendedor o plataforma donde se efectuó la compra.
          </p>
        </div>
      </div>
    </section>
  );
}
