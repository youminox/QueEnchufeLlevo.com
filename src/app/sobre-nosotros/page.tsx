import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description: `Cómo investigamos estándares IEC (Tipos A–O), voltajes de red y evaluamos adaptadores universales GaN, convertidores y power banks en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#f2c598] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#162130] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f2c598]">
            E-E-A-T · Metodología de Evaluación
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            Sobre {SITE_NAME} y Cómo Investigamos Cada Guía
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#243245]">
            {SITE_DOMAIN} es un medio independiente en español fundado por{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-extrabold underline text-[#162130]">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicado a resolver dudas reales de compatibilidad eléctrica para viajeros de España y Latinoamérica.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e6d7c6] bg-white p-7 sm:p-9 space-y-4 text-[15px] leading-relaxed text-[#243245]">
          <h2 className="font-display text-2xl font-black text-[#162130]">
            Cómo Verificamos Estándares Eléctricos y Productos en Amazon
          </h2>
          <p>
            Cada guía por país y cada comparativa comercial en {SITE_DOMAIN} pasa por un protocolo editorial estricto antes de publicarse:
          </p>
          <ul className="space-y-2.5 pl-5 list-disc">
            <li>
              <strong>Normativa IEC oficial:</strong> Contrastamos los 15 tipos de tomacorrientes (A–O), voltajes nominales (100V a 240V) y frecuencias (50 Hz y 60 Hz) frente a las especificaciones de la Comisión Electrotécnica Internacional (IEC World Plugs) y particularidades locales como los sistemas mixtos de Japón, Brasil, Cuba, Perú o Sudáfrica.
            </li>
            <li>
              <strong>Fichas técnicas reales sin modelos inventados:</strong> Solo analizamos modelos reales y verificables en Amazon España y Amazon USA/Latam (TESSAN, EPICKA, SKROSS, Anker, UGREEN, Baseus, Belkin, LENCENT, MOMAX, BESTEK, Ceptics, INIU), comprobando fusibles (6A/8A/10A), reparto real de potencia GaN por puerto, capacidad exacta en Wh para normativa IATA (`&lt; 100 Wh`) y ausencia de varistores MOV en regletas para cruceros.
            </li>
            <li>
              <strong>Independencia editorial:</strong> Ninguna marca paga por aparecer en nuestros rankings. Señalamos con la misma claridad los puntos fuertes y las limitaciones reales (peso en pared, ausencia de toma de tierra, incompatibilidad con secadores o caídas de potencia al conectar múltiples cables).
            </li>
          </ul>
          <p>
            ¿Detectaste algún cambio en la red eléctrica de un destino o quieres sugerir una comparativa? Escríbenos a{" "}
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
