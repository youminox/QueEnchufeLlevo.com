"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseProduct {
  id: string;
  name: string;
  badge: string;
  specs: string;
  summary: string;
  queryES: string;
  queryUS: string;
  articleSlug: string;
}

const STAR_PRODUCTS: ShowcaseProduct[] = [
  {
    id: "tessan-wta04",
    name: "TESSAN TS-WTA04 100W GaN",
    badge: "Adaptador Universal Top",
    specs: "+200 Países · 100W GaN · 2x USB-C + 2x USB-A + AC",
    summary:
      "Un solo cubo para cargar portátil, móvil y cámara en EE. UU., Reino Unido, Europa, Japón y Australia con doble fusible de 10A.",
    queryES: "TESSAN adaptador viaje universal 100W GaN",
    queryUS: "TESSAN TS-WTA04 100W GaN universal travel adapter",
    articleSlug: "tessan-ts-wta04-adaptador-universal-100w-gan-analisis",
  },
  {
    id: "epicka-ta105",
    name: "EPICKA TA-105 Max 75W GaN",
    badge: "Más Vendido Viajeros",
    specs: "US / UK / EU / AU · 75W PD · 5 Puertos USB + Toma AC",
    summary:
      "Equilibrio perfecto entre potencia USB-C PD para portátiles ligeros, clavijas deslizantes seguras y formato compacto para cabina.",
    queryES: "EPICKA adaptador viaje universal USB C",
    queryUS: "EPICKA TA-105 universal travel adapter USB C",
    articleSlug: "epicka-ta-105-max-75w-gan-adaptador-viaje-analisis",
  },
  {
    id: "anker-prime-100w",
    name: "Anker Prime 100W GaN",
    badge: "Cargador GaN Modular",
    specs: "100–240V · 100W · 2x USB-C + 1x USB-A · ActiveShield",
    summary:
      "Bivoltaje mundial ultracompacto con control térmico avanzado para sustituir todos tus cargadores en casa y en ruta.",
    queryES: "Anker Prime 100W GaN cargador USB C",
    queryUS: "Anker Prime 100W GaN wall charger USB C",
    articleSlug: "anker-prime-100w-gan-cargador-viaje-a2688-analisis",
  },
  {
    id: "tessan-ts105",
    name: "TESSAN TS-105 Regleta Viaje",
    badge: "Apta Cruceros & Hoteles",
    specs: "Sin Sobretensión · Enchufe Plano · 3 Tomas AC + USB-C",
    summary:
      "Multiplica el único enchufe de la habitación o camarote de crucero (sin surge protector) con cable compacto para maleta.",
    queryES: "TESSAN regleta viaje enchufe plano USB C",
    queryUS: "TESSAN flat plug travel power strip cruise ship approved",
    articleSlug: "tessan-ts-105-regleta-plana-crucero-analisis",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveItems, setLiveItems] = useState<Record<string, AmazonLiveItem | null>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qell-region-change", onChange);
    return () => window.removeEventListener("qell-region-change", onChange);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setLiveItems({});
      return;
    }
    let active = true;
    fetchAmazonBundle({
      country: "ES",
      searchQueries: STAR_PRODUCTS.map((p) => p.queryES),
    }).then((res) => {
      if (!active || !res.live) return;
      const mapped: Record<string, AmazonLiveItem | null> = {};
      for (const p of STAR_PRODUCTS) {
        const hits = res.searches[p.queryES] || [];
        mapped[p.id] = hits.find((x) => x.in_stock) || hits[0] || null;
      }
      setLiveItems(mapped);
    });
    return () => {
      active = false;
    };
  }, [region]);

  const latestFetchedLabel = useMemo(() => {
    if (region !== "ES") return null;
    const dates = Object.values(liveItems)
      .filter((it): it is AmazonLiveItem => Boolean(it?.fetched_at && it?.price_display))
      .map((it) => it.fetched_at)
      .sort()
      .reverse();
    return dates[0] ? formatAmazonFetchedAt(dates[0]) : null;
  }, [region, liveItems]);

  return (
    <section
      id="vitrina-amazon"
      className="scroll-mt-20 border-t border-[#e6d7c6] bg-[#f6ede2]/60 py-16 sm:py-20"
    >
      <div className="wrap">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#d95d39]">
              imprescindibles verificados para tu maleta
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-4xl">
              Top Adaptadores GaN, Cargadores y Regletas en Amazon
            </h2>
            <p className="mt-2 text-sm text-[#3a495c]">
              Selección directa de nuestros modelos estrella de energía para viajes internacionales, sincronizada con{" "}
              {region === "ES" ? "Amazon España (EUR)" : "Amazon USA y Latinoamérica"}.
            </p>
          </div>
          <Link
            href="/categoria/adaptadores-universales/"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#162130]/20 bg-white px-4 py-2 text-xs font-extrabold text-[#162130] hover:border-[#162130]"
          >
            Ver comparativas →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_PRODUCTS.map((item) => {
            const live = region === "ES" ? liveItems[item.id] || null : null;
            const isLiveES = region === "ES" && Boolean(live);
            const imgUrl =
              isLiveES && !failedImages[item.id]
                ? live?.image_large_url || live?.image_medium_url || null
                : null;
            const hasPrice = Boolean(isLiveES && live?.price_display && !live?.is_out_of_stock);

            return (
              <article
                key={item.id}
                className="qell-card flex flex-col justify-between rounded-3xl border border-[#e6d7c6] bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#f2c598]/65 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#162130]">
                      {item.badge}
                    </span>
                    {isLiveES && live?.in_stock && !live?.is_out_of_stock && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                    {isLiveES && live?.is_out_of_stock && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  {/* White-framed HD photo or clean branded icon */}
                  <div className="mt-4 flex h-36 w-full items-center justify-center rounded-2xl border border-[#f0e4d6] bg-white p-3">
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#faf5ee] text-xl">
                          ⚡
                        </span>
                        <span className="mt-2 font-mono text-[10px] font-bold text-[#5d6c7e]">
                          {item.name}
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#162130]">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] font-bold text-[#d95d39]">
                    {item.specs}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#3a495c]">{item.summary}</p>

                  {/* Strict Hybrid Mode live pricing ONLY in ES */}
                  {hasPrice && live && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-[#faf5ee] px-3 py-2">
                      <span className="font-display text-lg font-black text-[#162130]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="font-mono text-[11px] text-[#5d6c7e] line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {live.savings_percentage && live.savings_percentage > 0 && (
                        <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                          -{live.savings_percentage}%
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-2 border-t border-[#f0e4d6] pt-3.5">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    liveUrl={isLiveES ? live?.detail_page_url || null : null}
                    priceDisplay={isLiveES ? live?.price_display || null : null}
                    live={isLiveES}
                    isOutOfStock={Boolean(isLiveES && live?.is_out_of_stock)}
                    compact
                    className="w-full"
                  />
                  <Link
                    href={`/${item.articleSlug}/`}
                    className="block text-center text-[11px] font-bold text-[#3a495c] hover:text-[#d95d39] transition-colors"
                  >
                    Leer análisis técnico →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {latestFetchedLabel && (
          <p className="mt-5 text-[11px] text-[#5d6c7e]">
            Precios y disponibilidad de Amazon.es actualizados el {latestFetchedLabel}. Como Afiliado de Amazon, obtenemos ingresos por compras adscritas aplicables.
          </p>
        )}
      </div>
    </section>
  );
}
