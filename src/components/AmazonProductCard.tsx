"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonLiveVariation[];
  variationDimensions?: string[];
  region?: AmazonStoreRegion;
  managedLive?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  liveItem: externalLiveItem = null,
  alternatives: externalAlternatives = [],
  variations: externalVariations = [],
  variationDimensions = [],
  region: externalRegion,
  managedLive = false,
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonStoreRegion>("ES");
  const [selfLiveItem, setSelfLiveItem] = useState<AmazonLiveItem | null>(null);
  const [selfAlternatives, setSelfAlternatives] = useState<AmazonLiveItem[]>([]);
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const region = externalRegion ?? internalRegion;

  useEffect(() => {
    if (externalRegion) return;
    setInternalRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setInternalRegion(detail);
    };
    window.addEventListener("qell-region-change", onChange);
    return () => window.removeEventListener("qell-region-change", onChange);
  }, [externalRegion]);

  // Standalone self-enrichment if rendered outside AmazonLiveComparisonBlock
  useEffect(() => {
    if (managedLive || region !== "ES") return;
    let active = true;
    fetchAmazonBundle({
      country: "ES",
      asins: product.asinES ? [product.asinES] : [],
      searchQueries: product.queryES ? [product.queryES] : [],
    }).then((res) => {
      if (!active || !res.live) return;
      const byAsin = product.asinES ? res.items[product.asinES.toUpperCase()] : undefined;
      const searchHits = product.queryES ? res.searches[product.queryES] || [] : [];
      const chosen = byAsin || searchHits.find((x) => x.in_stock) || searchHits[0] || null;
      setSelfLiveItem(chosen);
      if (chosen?.is_out_of_stock) {
        setSelfAlternatives(
          searchHits.filter((x) => x.in_stock && x.asin !== chosen.asin).slice(0, 3)
        );
      } else {
        setSelfAlternatives([]);
      }
    });
    return () => {
      active = false;
    };
  }, [managedLive, region, product.asinES, product.queryES]);

  const liveItem = managedLive ? externalLiveItem : selfLiveItem;
  const alternatives = managedLive ? externalAlternatives : selfAlternatives;
  const variations = region === "ES" ? externalVariations : [];

  const activeVariation =
    selectedVariationAsin && variations.length > 1
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  // Reset image error state if image source changes
  const activeImage =
    region === "ES"
      ? activeVariation?.image_url ||
        liveItem?.image_large_url ||
        liveItem?.image_medium_url ||
        null
      : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImage]);

  // Strict Hybrid Mode: live data ONLY when region === "ES" and live item exists
  const isLiveES = region === "ES" && Boolean(liveItem);
  const activePriceDisplay = isLiveES
    ? activeVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isLiveES
    ? activeVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isLiveES
    ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isLiveES
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isLiveES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeUrl = isLiveES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const fetchedLabel =
    isLiveES && activePriceDisplay && !activeOutOfStock
      ? formatAmazonFetchedAt(liveItem?.fetched_at)
      : null;

  const showDiscount =
    Boolean(activeSavingsPct && activeSavingsPct > 0) &&
    Boolean(activePriceDisplay) &&
    !activeOutOfStock;
  const showStrikethrough =
    Boolean(activeListPriceDisplay) &&
    activeListPriceDisplay !== activePriceDisplay &&
    Boolean(activePriceDisplay) &&
    !activeOutOfStock;

  return (
    <article className="qell-card rounded-3xl border border-[#e6d7c6] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* HD Product Photo in crisp white frame (or clean editorial fallback) */}
        <div className="shrink-0">
          {activeImage && !imgFailed ? (
            <div className="flex h-32 w-full items-center justify-center rounded-2xl border border-[#e6d7c6] bg-white p-3 sm:h-36 sm:w-36">
              <img
                src={activeImage}
                alt={product.name}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ) : (
            <div className="flex h-28 w-full flex-col items-center justify-center rounded-2xl border border-[#e6d7c6] bg-[#faf5ee] p-3 text-center sm:h-36 sm:w-36">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#162130] text-lg text-[#f2c598]">
                🔌
              </span>
              <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#5d6c7e] line-clamp-2">
                {product.powerOrCapacity || product.plugStandard || "Equipo de Viaje"}
              </span>
            </div>
          )}
        </div>

        {/* Product Header, Strict Hybrid Live Price Block & Primary CTA */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#162130] font-mono text-xs font-extrabold text-[#f2c598]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#f2c598]/65 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#162130]">
                    {product.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 font-display text-xl font-black tracking-tight text-[#162130]">
                {product.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#d95d39]">
                Ideal para: <span className="text-[#162130]">{product.bestFor}</span>
              </p>
            </div>

            <AmazonButton
              queryES={product.queryES}
              queryUS={product.queryUS}
              asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
              asinUS={product.asinUS}
              liveUrl={activeUrl}
              priceDisplay={activePriceDisplay}
              live={isLiveES}
              isOutOfStock={activeOutOfStock}
              className="shrink-0"
            />
          </div>

          {/* STRICT HYBRID MODE: Live Price, Discount, Stock ONLY when region === "ES" && live */}
          {isLiveES && activeOutOfStock && (
            <div className="mt-3.5 rounded-2xl border border-amber-300 bg-amber-50 p-3.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-amber-900">
                <span>⚠️ Temporalmente sin stock en Amazon España</span>
              </div>
              {alternatives.length > 0 && (
                <div className="mt-3 space-y-2 border-t border-amber-200/80 pt-2.5">
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
                    Alternativas en stock ahora mismo en Amazon.es:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {alternatives.slice(0, 2).map((alt) => (
                      <a
                        key={alt.asin}
                        href={
                          alt.detail_page_url ||
                          `https://www.amazon.es/dp/${alt.asin}?tag=${alt.partner_tag}`
                        }
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2 transition-colors hover:border-[#d95d39]"
                      >
                        {(alt.image_medium_url || alt.image_large_url) && (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e6d7c6] bg-white p-1">
                            <img
                              src={alt.image_medium_url || alt.image_large_url || ""}
                              alt={alt.title || alt.asin}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[11px] font-bold leading-snug text-[#162130]">
                            {alt.title || "Ver alternativa en Amazon.es"}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            {alt.price_display && (
                              <span className="font-mono text-[11px] font-black text-[#162130]">
                                {alt.price_display}
                              </span>
                            )}
                            <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-800">
                              ✓ En stock
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {isLiveES && !activeOutOfStock && activePriceDisplay && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#e6d7c6] bg-[#faf5ee] px-3.5 py-2.5">
              <span className="font-display text-xl font-black tracking-tight text-[#162130]">
                {activePriceDisplay}
              </span>
              {showStrikethrough && (
                <span className="font-mono text-xs font-semibold text-[#5d6c7e] line-through">
                  {activeListPriceDisplay}
                </span>
              )}
              {showDiscount && (
                <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                  -{activeSavingsPct}%
                </span>
              )}
              {activeInStock && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                  ✓ En stock
                </span>
              )}
            </div>
          )}

          {/* Interactive GetVariations Selector when variations.length > 1 (ES Live) */}
          {isLiveES && variations.length > 1 && (
            <div className="mt-3.5">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#5d6c7e]">
                {variationDimensions.length > 0
                  ? `Opciones disponibles (${variationDimensions.join(" / ")}):`
                  : "Otras variantes en Amazon.es:"}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isSelected = activeVariation?.asin === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() =>
                        setSelectedVariationAsin(isSelected ? null : v.asin)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[#162130] bg-[#162130] text-[#faf5ee]"
                          : v.is_out_of_stock
                            ? "border-amber-200 bg-amber-50/70 text-amber-800 hover:border-amber-400"
                            : "border-[#e6d7c6] bg-white text-[#162130] hover:border-[#d95d39]"
                      }`}
                    >
                      <span className="max-w-[140px] truncate">{v.label}</span>
                      {v.price_display && !v.is_out_of_stock && (
                        <span
                          className={`font-mono text-[10px] ${
                            isSelected ? "text-[#f2c598]" : "text-[#5d6c7e]"
                          }`}
                        >
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {(product.plugStandard || product.voltage || product.powerOrCapacity) && (
        <div className="mt-4 grid gap-2 rounded-2xl bg-[#faf5ee] p-3.5 sm:grid-cols-3">
          {product.plugStandard && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5d6c7e]">
                Clavijas / Estándar
              </span>
              <span className="text-xs font-bold text-[#162130]">{product.plugStandard}</span>
            </div>
          )}
          {product.voltage && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5d6c7e]">
                Voltaje / Entrada
              </span>
              <span className="text-xs font-bold text-[#162130]">{product.voltage}</span>
            </div>
          )}
          {product.powerOrCapacity && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5d6c7e]">
                Potencia / Capacidad
              </span>
              <span className="text-xs font-bold text-[#162130]">{product.powerOrCapacity}</span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[#2d3b4e]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#e6d7c6] bg-[#faf5ee] px-3 py-1 font-mono text-[11px] font-semibold text-[#3a495c]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-bold text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-900/10 bg-amber-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="font-bold text-amber-700">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0e4d6] pt-4">
        <span className="text-[11px] text-[#5d6c7e]">
          {fetchedLabel
            ? `Precio y disponibilidad en Amazon.es actualizados el ${fetchedLabel}. Sujeto a cambios.`
            : "Enlace de afiliado Amazon con detección automática España / USA-Latam"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          liveUrl={activeUrl}
          priceDisplay={activePriceDisplay}
          live={isLiveES}
          isOutOfStock={activeOutOfStock}
          compact
        />
      </div>
    </article>
  );
}
