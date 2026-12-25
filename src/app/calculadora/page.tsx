import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { PLUG_STANDARDS, type PlugCode } from "@/lib/plug-finder-data";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import TravelPlugCompatibilityTool from "@/components/TravelPlugCompatibilityTool";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Enchufes y Voltaje por País (+195 Destinos)`,
  description: `Herramienta interactiva de ${SITE_DOMAIN}: selecciona tu país de origen y destino para ver compatibilidad física de clavijas (Tipos A–O), voltaje, frecuencia y adaptador ideal.`,
  alternates: { canonical: `${SITE_URL}/calculadora/` },
};

const ALL_PLUG_CODES: PlugCode[] = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O"];

export default function CalculadoraPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <div className="pb-16">
      <section className="bg-[#f2c598]/60 py-10 sm:py-14 border-b border-[#162130]/10">
        <div className="wrap max-w-4xl">
          <span className="inline-flex rounded-full bg-[#162130] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f2c598]">
            Base de Datos IEC · 195+ Países y Territorios
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            Calculadora Interactiva de Enchufes y Voltaje Internacional
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#243245]">
            Comprueba la compatibilidad eléctrica real entre tu país de residencia y tu próximo destino. Verifica al instante si tus cargadores encajan directo, si basta un adaptador universal GaN o si un aparato térmico de voltaje único requiere convertidor.
          </p>
        </div>
      </section>

      <TravelPlugCompatibilityTool publishedSlugs={publishedSlugs} />

      <section className="wrap mt-8">
        <h2 className="font-display text-2xl font-black tracking-tight text-[#162130] sm:text-3xl">
          Tabla Maestra de los 15 Tipos de Enchufes del Mundo (Tipo A al Tipo O)
        </h2>
        <p className="mt-2 text-sm text-[#3a495c]">
          Referencia oficial IEC de todas las clavijas y tomacorrientes utilizados a nivel mundial.
        </p>

        <div className="qell-table-wrap mt-6">
          <table className="qell-table">
            <thead>
              <tr>
                <th>Estándar</th>
                <th>Configuración de Clavijas</th>
                <th>Tierra</th>
                <th>Amperaje</th>
                <th>Regiones Principales</th>
                <th>Clave Técnica</th>
              </tr>
            </thead>
            <tbody>
              {ALL_PLUG_CODES.map((code) => {
                const m = PLUG_STANDARDS[code];
                return (
                  <tr key={code}>
                    <td className="font-black text-[#162130] whitespace-nowrap">{m.name}</td>
                    <td>{m.pins}</td>
                    <td>{m.grounded ? "Sí" : "No"}</td>
                    <td className="font-mono text-xs">{m.maxAmps}</td>
                    <td>{m.regions}</td>
                    <td className="text-xs text-[#3a495c]">{m.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
