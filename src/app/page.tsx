import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import HeroJunoStage from "@/components/home/HeroJunoStage";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import TravelPlugCompatibilityTool from "@/components/TravelPlugCompatibilityTool";
import StickyAdapterScrollSection from "@/components/home/StickyAdapterScrollSection";
import TravelPowerLineupShowcase from "@/components/home/TravelPowerLineupShowcase";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — ¿Qué Enchufe Llevo? Guía de Voltaje, Adaptadores y Países`,
  description:
    "Consulta qué tipo de enchufe, adaptador universal o convertidor de voltaje necesitas para viajar a +195 países. Herramienta interactiva Origen→Destino y comparativas en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Compatibilidad de Enchufes, Voltaje y Adaptadores de Viaje`,
    description:
      "Guía interactiva en español para viajeros: comprueba clavijas (Tipos A–O), voltaje 110V/230V, adaptadores GaN, power banks para avión y convertidores en Amazon.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cuál es la diferencia entre un adaptador de enchufe y un convertidor de voltaje?",
    a: "Un adaptador de enchufe solo cambia la forma física de las clavijas (por ejemplo, de europeo Tipo C/F a británico Tipo G o americano Tipo A/B), pero deja pasar exactamente el voltaje de la pared. Un convertidor o transformador sí modifica la tensión eléctrica (por ejemplo, reduce 230V de Europa a 110V para un aparato comprado en EE. UU. o México).",
  },
  {
    q: "¿Cómo sé si mi cargador de móvil, MacBook o cámara necesita transformador?",
    a: "Mira la letra pequeña impresa en el cargador. Si pone 'INPUT: 100-240V ~ 50/60Hz', es un dispositivo Dual Voltage (bivoltaje mundial) y solo necesitas un adaptador físico de clavija o un cargador GaN, nunca un transformador.",
  },
  {
    q: "¿Puedo llevar mi Dyson Airwrap, Supersonic o plancha de pelo a Estados Unidos, Japón o Europa?",
    a: "La mayoría de los modelos Dyson Airwrap y Supersonic son de voltaje único (230V si los compraste en Europa o 120V si son de América) y los convertidores de viaje baratos suelen dañar su placa electrónica. En cambio, muchas planchas modernas (como la línea principal ghd o equipos marcados Dual Voltage) sí aceptan 110–240V.",
  },
  {
    q: "¿Qué power bank puedo subir al avión y qué regleta dejan pasar en un crucero?",
    a: "En aviones (norma IATA/TSA), las baterías externas deben ir SIEMPRE en el equipaje de mano (prohibidas en maleta facturada) y no superar los 100 Wh (~27,000 mAh a 3.7V) sin permiso previo. En cruceros (Royal Caribbean, MSC, Carnival), las navieras confiscan regletas con protector contra sobretensiones; debes llevar una regleta explícitamente marcada 'No Surge Protection / Cruise Approved' como Anker 321 Cube o TESSAN TS-105.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero Juno ("Protein Iced Tea") Adapted to World Travel Plug Adapters */}
      <HeroJunoStage
        activeCount={published.length}
        imagesCount={featuredWithPhotos.length}
      />

      {/* 2. Curved Arched Navy Marquee Divider */}
      <CurvedMarqueeDivider />

      {/* 3. Interactive Country-to-Country Plug, Voltage & Frequency Compatibility Tool */}
      <TravelPlugCompatibilityTool publishedSlugs={publishedSlugs} />

      {/* 4. Juno Sticky Travel Adapter + Flowing White Wave + 4 Alternating Tilted Amber Cards */}
      <StickyAdapterScrollSection />

      {/* 5. Juno 3-Pillar Travel Power Showcase */}
      <TravelPowerLineupShowcase />

      {/* 5b. Live Amazon ES / Hybrid Star Products Showcase */}
      <AmazonHomeShowcase />

      {/* 6. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 border-y border-[#e6d7c6] bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#d95d39]">
                  selección editorial con análisis real
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
                  Rankings y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#3a495c]">
                  Comparativas técnicas y pruebas reales de los adaptadores universales, convertidores de voltaje, cargadores GaN, power banks para avión y accesorios mejor valorados en Amazon España y USA/Latinoamérica.
                </p>
              </div>
              <Link
                href="/guias/"
                className="inline-flex items-center gap-2 rounded-full bg-[#162130] px-5 py-2.5 text-xs font-extrabold text-[#faf5ee] hover:bg-[#24364d] self-start"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="qell-card group flex flex-col overflow-hidden rounded-3xl border border-[#e6d7c6] bg-[#faf5ee]/55"
                >
                  <div className="relative overflow-hidden bg-[#f2c598]/30">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#162130]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#f2c598]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-black leading-snug text-[#162130] group-hover:text-[#d95d39] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#3a495c] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#e6d7c6] pt-3 text-[11px] font-bold text-[#162130]">
                      <span>{item.readTime}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. 8 Thematic Cluster Hubs Bento Grid (<= 2 clicks from Home) */}
      <section id="categorias" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#d95d39]">
              arquitectura por silos de viaje
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
              Explora las 8 Categorías Especializadas
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="qell-card group flex flex-col justify-between rounded-3xl border border-[#e6d7c6] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f2c598]/55 text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#faf5ee] px-3 py-1 font-mono text-[11px] font-bold text-[#3a495c]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#162130] group-hover:text-[#d95d39] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#3a495c]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#f0e4d6] pt-3 font-mono text-[10px] font-bold text-[#d95d39]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section id="guias" className="scroll-mt-20 border-t border-[#e6d7c6] bg-[#f6ede2]/75 py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#d95d39]">
                  destinos y dudas en tendencia en Google
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
                  Guías Rápidas por País y Voltaje
                </h2>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#162130]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#162130] hover:border-[#162130] self-start"
              >
                Explorar índice completo →
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="qell-card group flex flex-col justify-between rounded-3xl border border-[#e6d7c6] bg-white p-5"
                >
                  <div>
                    <span className="rounded-full bg-[#faf5ee] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#d95d39]">
                      Guía Verificada
                    </span>
                    <h3 className="mt-3 font-display text-base font-black leading-snug text-[#162130] group-hover:text-[#d95d39] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3a495c] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#f0e4d6] pt-3 text-[11px] font-bold text-[#162130]">
                    <span>{info.readTime}</span>
                    <span>Leer →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Home FAQs */}
      <section className="py-16 sm:py-24">
        <div className="wrap max-w-4xl">
          <div className="text-center reveal">
            <span className="font-script-note text-2xl font-bold text-[#d95d39]">
              resuelve tus dudas antes de volar
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
              Preguntas Frecuentes sobre Enchufes y Voltaje
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-3xl border border-[#e6d7c6] bg-white p-6"
              >
                <summary className="flex items-center justify-between gap-4 font-display text-base sm:text-lg font-black text-[#162130] cursor-pointer list-none">
                  <span>{faq.q}</span>
                  <span className="shrink-0 text-xl font-bold text-[#d95d39] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#3a495c]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
