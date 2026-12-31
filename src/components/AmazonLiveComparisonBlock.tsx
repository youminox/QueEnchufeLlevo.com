"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
  sectionId?: string;
  showIndex?: boolean;
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
  sectionId = "modelos-analizados",
  showIndex = false,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveByProduct, setLiveByProduct] = useState<Record<number, AmazonLiveItem | null>>({});
  const [altsByProduct, setAltsByProduct] = useState<Record<number, AmazonLiveItem[]>>({});
  const [primaryVariations, setPrimaryVariations] = useState<AmazonLiveVariation[]>([]);
  const [primaryVarDimensions, setPrimaryVarDimensions] = useState<string[]>([]);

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
    if (region !== "ES" || products.length === 0) {
      setLiveByProduct({});
      setAltsByProduct({});
      setPrimaryVariations([]);
      setPrimaryVarDimensions([]);
      return;
    }

    let active = true;
    const asins = products.map((p) => p.asinES).filter(Boolean) as string[];
    const searchQueries = products.map((p) => p.queryES).filter(Boolean);
    const initialVarAsin = products[0]?.asinES || undefined;

    fetchAmazonBundle({
      country: "ES",
      asins,
      searchQueries,
      variationAsin: initialVarAsin,
    }).then(async (res) => {
      if (!active || !res.live) return;

      const resolvedMap: Record<number, AmazonLiveItem | null> = {};
      const alternativesMap: Record<number, AmazonLiveItem[]> = {};

      products.forEach((p, idx) => {
        const byAsin = p.asinES ? res.items[p.asinES.toUpperCase()] : undefined;
        const searchHits = p.queryES ? res.searches[p.queryES] || [] : [];
        const chosen = byAsin || searchHits.find((x) => x.in_stock) || searchHits[0] || null;
        resolvedMap[idx] = chosen;
        if (chosen?.is_out_of_stock) {
          alternativesMap[idx] = searchHits
            .filter((x) => x.in_stock && x.asin !== chosen.asin)
            .slice(0, 3);
        } else {
          alternativesMap[idx] = [];
        }
      });

      setLiveByProduct(resolvedMap);
      setAltsByProduct(alternativesMap);

      if (res.variations.length > 1) {
        setPrimaryVariations(res.variations);
        setPrimaryVarDimensions(res.dimensions);
      } else if (!initialVarAsin && resolvedMap[0]?.asin) {
        const varRes = await fetchAmazonVariations(resolvedMap[0].asin, "ES");
        if (active && varRes.variations.length > 1) {
          setPrimaryVariations(varRes.variations);
          setPrimaryVarDimensions(varRes.dimensions);
        }
      }
    });

    return () => {
      active = false;
    };
  }, [region, products]);

  const anyLivePriceES = useMemo(() => {
    if (region !== "ES") return false;
    return Object.values(liveByProduct).some(
      (it) => Boolean(it && it.price_display && !it.is_out_of_stock)
    );
  }, [region, liveByProduct]);

  const latestFetchedLabel = useMemo(() => {
    if (region !== "ES") return null;
    const dates = Object.values(liveByProduct)
      .filter((it): it is AmazonLiveItem => Boolean(it?.fetched_at && it?.price_display))
      .map((it) => it.fetched_at)
      .sort()
      .reverse();
    return dates[0] ? formatAmazonFetchedAt(dates[0]) : null;
  }, [region, liveByProduct]);

  if (!products || products.length === 0) return null;

  return (
    <section id={sectionId} className="scroll-mt-24 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-black tracking-tight text-[#162130] sm:text-3xl">
            {heading}
          </h2>
          {region === "ES" && anyLivePriceES && (
            <p className="mt-1 font-mono text-[11px] font-bold text-emerald-800">
              ● Catálogo en vivo Amazon España (precios y disponibilidad verificados)
            </p>
          )}
        </div>

        {products.length > 1 && (
          <div
            className="inline-flex self-start rounded-full border border-[#e6d7c6] bg-white p-1 text-xs font-extrabold"
            role="group"
            aria-label="Cambiar vista de comparación"
          >
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "cards"
                  ? "bg-[#162130] text-[#faf5ee]"
                  : "text-[#3a495c] hover:text-[#162130]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-[#162130] text-[#faf5ee]"
                  : "text-[#3a495c] hover:text-[#162130]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {products.map((prod, idx) => (
            <AmazonProductCard
              key={prod.name}
              product={prod}
              index={showIndex ? idx : undefined}
              liveItem={liveByProduct[idx] || null}
              alternatives={altsByProduct[idx] || []}
              variations={idx === 0 ? primaryVariations : []}
              variationDimensions={idx === 0 ? primaryVarDimensions : []}
              region={region}
              managedLive
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="qell-table-wrap rounded-3xl border border-[#e6d7c6] bg-white shadow-xs">
            <table className="qell-table w-full">
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Ideal para</th>
                  <th>Especificaciones clave</th>
                  {region === "ES" && anyLivePriceES && <th>Amazon.es</th>}
                  <th>Enlace</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod, idx) => {
                  const liveItem = region === "ES" ? liveByProduct[idx] || null : null;
                  const isLiveES = region === "ES" && Boolean(liveItem);
                  const imgUrl = isLiveES
                    ? liveItem?.image_medium_url || liveItem?.image_large_url || null
                    : null;

                  return (
                    <tr key={prod.name}>
                      <td>
                        <div className="flex items-center gap-3 min-w-[200px]">
                          {imgUrl && (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#e6d7c6] bg-white p-1.5">
                              <img
                                src={imgUrl}
                                alt={prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            {prod.badge && (
                              <span className="inline-block rounded-full bg-[#f2c598]/60 px-2 py-0.5 text-[10px] font-extrabold text-[#162130]">
                                {prod.badge}
                              </span>
                            )}
                            <p className="mt-1 font-display text-sm font-black text-[#162130]">
                              {prod.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs text-[#2d3b4e] max-w-[220px]">{prod.bestFor}</td>
                      <td className="text-xs text-[#2d3b4e] max-w-[220px]">
                        <div className="space-y-1">
                          {prod.powerOrCapacity && (
                            <p className="font-bold text-[#162130]">{prod.powerOrCapacity}</p>
                          )}
                          {prod.plugStandard && (
                            <p className="text-[11px] text-[#5d6c7e]">{prod.plugStandard}</p>
                          )}
                        </div>
                      </td>
                      {region === "ES" && anyLivePriceES && (
                        <td className="whitespace-nowrap">
                          {isLiveES && liveItem?.is_out_of_stock ? (
                            <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-extrabold text-amber-900">
                              Sin stock
                            </span>
                          ) : isLiveES && liveItem?.price_display ? (
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5">
                                <span className="font-display text-base font-black text-[#162130]">
                                  {liveItem.price_display}
                                </span>
                                {liveItem.savings_percentage &&
                                  liveItem.savings_percentage > 0 && (
                                    <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                                      -{liveItem.savings_percentage}%
                                    </span>
                                  )}
                              </div>
                              {liveItem.list_price_display &&
                                liveItem.list_price_display !== liveItem.price_display && (
                                  <span className="block font-mono text-[11px] text-[#5d6c7e] line-through">
                                    {liveItem.list_price_display}
                                  </span>
                                )}
                              {liveItem.in_stock && (
                                <span className="inline-block text-[10px] font-extrabold text-emerald-700">
                                  ✓ En stock
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#5d6c7e]">Consultar en tienda</span>
                          )}
                        </td>
                      )}
                      <td className="whitespace-nowrap">
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={liveItem?.asin || prod.asinES}
                          asinUS={prod.asinUS}
                          liveUrl={isLiveES ? liveItem?.detail_page_url || null : null}
                          priceDisplay={isLiveES ? liveItem?.price_display || null : null}
                          live={isLiveES}
                          isOutOfStock={Boolean(isLiveES && liveItem?.is_out_of_stock)}
                          compact
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {latestFetchedLabel && (
            <p className="text-[11px] text-[#5d6c7e]">
              Precios y disponibilidad de Amazon.es actualizados el {latestFetchedLabel}. Los precios y el stock pueden variar en cualquier momento en la tienda oficial de Amazon.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
