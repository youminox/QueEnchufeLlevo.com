"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  COUNTRIES_DB,
  PLUG_STANDARDS,
  POPULAR_DESTINATIONS,
  POPULAR_ORIGINS,
  evaluateTripCompatibility,
  type DeviceCategory,
  type PlugCode,
} from "@/lib/plug-finder-data";
import { PREFILL_CALC_EVENT, openChat } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonSearch,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

function PlugSocketSvg({ code }: { code: PlugCode }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className="h-14 w-14 shrink-0"
      role="img"
      aria-label={`Diagrama del enchufe Tipo ${code}`}
    >
      <circle cx="40" cy="40" r="36" fill="#FAF5EE" stroke="#162130" strokeWidth="3" />
      {code === "A" && (
        <>
          <rect x="24" y="25" width="7" height="30" rx="2" fill="#162130" />
          <rect x="49" y="27" width="7" height="26" rx="2" fill="#162130" />
        </>
      )}
      {code === "B" && (
        <>
          <rect x="24" y="22" width="7" height="25" rx="2" fill="#162130" />
          <rect x="49" y="24" width="7" height="23" rx="2" fill="#162130" />
          <path d="M35 54a5 5 0 0 1 10 0v5H35v-5z" fill="#D95D39" />
        </>
      )}
      {code === "C" && (
        <>
          <circle cx="26" cy="40" r="6" fill="#162130" />
          <circle cx="54" cy="40" r="6" fill="#162130" />
        </>
      )}
      {code === "D" && (
        <>
          <circle cx="40" cy="23" r="6.5" fill="#D95D39" />
          <circle cx="25" cy="51" r="5.5" fill="#162130" />
          <circle cx="55" cy="51" r="5.5" fill="#162130" />
        </>
      )}
      {code === "E" && (
        <>
          <circle cx="40" cy="23" r="4.5" fill="#D95D39" />
          <circle cx="25" cy="44" r="6" fill="#162130" />
          <circle cx="55" cy="44" r="6" fill="#162130" />
        </>
      )}
      {code === "F" && (
        <>
          <rect x="36" y="10" width="8" height="7" rx="2" fill="#D95D39" />
          <rect x="36" y="63" width="8" height="7" rx="2" fill="#D95D39" />
          <circle cx="25" cy="40" r="6" fill="#162130" />
          <circle cx="55" cy="40" r="6" fill="#162130" />
        </>
      )}
      {code === "G" && (
        <>
          <rect x="36" y="18" width="8" height="16" rx="1.5" fill="#D95D39" />
          <rect x="18" y="47" width="16" height="8" rx="1.5" fill="#162130" />
          <rect x="46" y="47" width="16" height="8" rx="1.5" fill="#162130" />
        </>
      )}
      {code === "H" && (
        <>
          <circle cx="25" cy="30" r="5.5" fill="#162130" />
          <circle cx="55" cy="30" r="5.5" fill="#162130" />
          <circle cx="40" cy="54" r="5.5" fill="#D95D39" />
        </>
      )}
      {code === "I" && (
        <>
          <rect x="23" y="22" width="6" height="19" rx="1.5" transform="rotate(-30 26 31)" fill="#162130" />
          <rect x="51" y="22" width="6" height="19" rx="1.5" transform="rotate(30 54 31)" fill="#162130" />
          <rect x="37" y="46" width="6" height="16" rx="1.5" fill="#D95D39" />
        </>
      )}
      {code === "J" && (
        <>
          <circle cx="24" cy="37" r="5.5" fill="#162130" />
          <circle cx="56" cy="37" r="5.5" fill="#162130" />
          <circle cx="40" cy="49" r="5.5" fill="#D95D39" />
        </>
      )}
      {code === "K" && (
        <>
          <circle cx="26" cy="34" r="6" fill="#162130" />
          <circle cx="54" cy="34" r="6" fill="#162130" />
          <path d="M33 50h14a7 7 0 0 1-14 0z" fill="#D95D39" />
        </>
      )}
      {code === "L" && (
        <>
          <circle cx="22" cy="40" r="5.5" fill="#162130" />
          <circle cx="40" cy="40" r="5.5" fill="#D95D39" />
          <circle cx="58" cy="40" r="5.5" fill="#162130" />
        </>
      )}
      {code === "M" && (
        <>
          <circle cx="40" cy="22" r="8.5" fill="#D95D39" />
          <circle cx="24" cy="52" r="7" fill="#162130" />
          <circle cx="56" cy="52" r="7" fill="#162130" />
        </>
      )}
      {code === "N" && (
        <>
          <circle cx="24" cy="41" r="5.5" fill="#162130" />
          <circle cx="56" cy="41" r="5.5" fill="#162130" />
          <circle cx="40" cy="33" r="5.5" fill="#D95D39" />
        </>
      )}
      {code === "O" && (
        <>
          <circle cx="40" cy="24" r="5.5" fill="#D95D39" />
          <circle cx="25" cy="48" r="5.5" fill="#162130" />
          <circle cx="55" cy="48" r="5.5" fill="#162130" />
        </>
      )}
    </svg>
  );
}

const DEVICES: { id: DeviceCategory; label: string; icon: string; note: string }[] = [
  {
    id: "usb-electronics",
    label: "Móvil, Portátil, Cámara (USB-C)",
    icon: "💻",
    note: "Bivoltaje 100–240V",
  },
  {
    id: "hair-appliance",
    label: "Secador, Plancha, Dyson Airwrap",
    icon: "💨",
    note: "Alto consumo / Voltaje fijo",
  },
  {
    id: "cpap-medical",
    label: "Máquina CPAP / Equipo Médico",
    icon: "🩺",
    note: "Sensible a onda y tierra",
  },
  {
    id: "shaver-brush",
    label: "Afeitadora / Cepillo Eléctrico",
    icon: "🪒",
    note: "Verificar etiqueta 100–240V",
  },
];

export default function TravelPlugCompatibilityTool({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [originCode, setOriginCode] = useState("ES");
  const [destCode, setDestCode] = useState("US");
  const [device, setDevice] = useState<DeviceCategory>("usb-electronics");
  const [destSearch, setDestSearch] = useState("");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveRec, setLiveRec] = useState<AmazonLiveItem | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const detail = (ev as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qell-region-change", onRegion);
    return () => window.removeEventListener("qell-region-change", onRegion);
  }, []);

  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ origin?: string; destination?: string }>).detail;
      if (detail?.origin) setOriginCode(detail.origin);
      if (detail?.destination) setDestCode(detail.destination);
    };
    window.addEventListener(PREFILL_CALC_EVENT, handler);
    return () => window.removeEventListener(PREFILL_CALC_EVENT, handler);
  }, []);

  const sortedCountries = useMemo(
    () => [...COUNTRIES_DB].sort((a, b) => a.name.localeCompare(b.name, "es")),
    []
  );

  const filteredDestinations = useMemo(() => {
    const q = destSearch.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (!q) return sortedCountries;
    return sortedCountries.filter((c) =>
      c.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q)
    );
  }, [destSearch, sortedCountries]);

  const result = useMemo(
    () => evaluateTripCompatibility(originCode, destCode, device),
    [originCode, destCode, device]
  );

  useEffect(() => {
    if (region !== "ES" || !result.recommendedQueryES) {
      setLiveRec(null);
      return;
    }
    let active = true;
    const timer = setTimeout(() => {
      fetchAmazonSearch(result.recommendedQueryES, "ES").then((items) => {
        if (!active) return;
        setLiveRec(items.find((x) => x.in_stock) || items[0] || null);
      });
    }, 200);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [region, result.recommendedQueryES]);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);
  const destArticlePublished =
    result.destination.articleSlug && publishedSet.has(result.destination.articleSlug)
      ? result.destination.articleSlug
      : null;

  const swapCountries = () => {
    setOriginCode(destCode);
    setDestCode(originCode);
  };

  return (
    <section id="calculadora-enchufes" className="scroll-mt-20 py-12 sm:py-16">
      <div className="wrap">
        <div className="rounded-[2.5rem] border border-[#e6d7c6] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(22,33,48,0.18)] sm:p-10">
          {/* Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex rounded-full bg-[#f2c598]/60 px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#162130]">
                Herramienta Interactiva · +195 Países IEC
              </span>
              <h2 className="mt-2 font-display text-2xl font-black tracking-tight text-[#162130] sm:text-4xl">
                Comprobador de Enchufe, Voltaje y Frecuencia
              </h2>
              <p className="mt-1.5 text-sm text-[#3a495c]">
                Elige tu país de salida, tu destino y el aparato que llevas para saber al instante si necesitas adaptador, convertidor o nada.
              </p>
            </div>
            <button
              type="button"
              onClick={swapCountries}
              className="self-start rounded-full border border-[#162130]/20 bg-[#faf5ee] px-4 py-2 text-xs font-extrabold text-[#162130] hover:bg-[#162130] hover:text-white transition-colors cursor-pointer"
            >
              ⇄ Invertir Origen / Destino
            </button>
          </div>

          {/* Country Selectors */}
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {/* Origin */}
            <div className="rounded-3xl border border-[#e6d7c6] bg-[#faf5ee] p-5">
              <label
                htmlFor="origin-country"
                className="block font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#5d6c7e]"
              >
                1. País de Origen (tus enchufes actuales)
              </label>
              <select
                id="origin-country"
                value={originCode}
                onChange={(e) => setOriginCode(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#162130]/20 bg-white px-4 py-3 text-sm font-bold text-[#162130] focus:border-[#d95d39] focus:outline-none"
              >
                {sortedCountries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} — Tipo {c.plugs.join("/")} ({c.voltage}V · {c.frequency})
                  </option>
                ))}
              </select>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {POPULAR_ORIGINS.map((code) => {
                  const c = COUNTRIES_DB.find((x) => x.code === code);
                  if (!c) return null;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setOriginCode(code)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        originCode === code
                          ? "bg-[#162130] text-[#faf5ee]"
                          : "bg-white text-[#3a495c] hover:bg-[#f2c598]/50"
                      }`}
                    >
                      {c.name.split(" (")[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Destination */}
            <div className="rounded-3xl border border-[#e6d7c6] bg-[#faf5ee] p-5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="dest-country"
                  className="block font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#5d6c7e]"
                >
                  2. País de Destino (adónde viajas)
                </label>
                <input
                  type="text"
                  value={destSearch}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDestSearch(val);
                    const q = val.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                    if (q) {
                      const hit = sortedCountries.find((c) =>
                        c.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q)
                      );
                      if (hit) setDestCode(hit.code);
                    }
                  }}
                  placeholder="Filtrar país..."
                  aria-label="Filtrar país de destino"
                  className="w-36 rounded-full border border-[#162130]/15 bg-white px-3 py-1 text-[11px] text-[#162130] placeholder:text-[#7c8b9e] focus:border-[#d95d39] focus:outline-none"
                />
              </div>
              <select
                id="dest-country"
                value={destCode}
                onChange={(e) => setDestCode(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#162130]/20 bg-white px-4 py-3 text-sm font-bold text-[#162130] focus:border-[#d95d39] focus:outline-none"
              >
                {filteredDestinations.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} — Tipo {c.plugs.join("/")} ({c.voltage}V · {c.frequency})
                  </option>
                ))}
              </select>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {POPULAR_DESTINATIONS.slice(0, 9).map((code) => {
                  const c = COUNTRIES_DB.find((x) => x.code === code);
                  if (!c) return null;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setDestCode(code);
                        setDestSearch("");
                      }}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                        destCode === code
                          ? "bg-[#d95d39] text-white"
                          : "bg-white text-[#3a495c] hover:bg-[#f2c598]/50"
                      }`}
                    >
                      {c.name.split(" (")[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 3: Device Type Selector */}
          <div className="mt-5">
            <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#5d6c7e]">
              3. ¿Qué dispositivo vas a enchufar?
            </p>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {DEVICES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDevice(d.id)}
                  className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    device === d.id
                      ? "border-[#162130] bg-[#162130] text-white shadow-sm"
                      : "border-[#e6d7c6] bg-[#faf5ee]/70 text-[#162130] hover:border-[#d95d39]"
                  }`}
                >
                  <span className="text-xl">{d.icon}</span>
                  <div>
                    <p className="text-xs font-extrabold leading-tight">{d.label}</p>
                    <p
                      className={`mt-0.5 text-[10px] font-medium ${
                        device === d.id ? "text-[#f2c598]" : "text-[#5d6c7e]"
                      }`}
                    >
                      {d.note}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Instant Visual Results Panel */}
          <div className="mt-7 grid gap-5 lg:grid-cols-12">
            {/* Left: Socket Diagrams & Voltage Specs */}
            <div className="rounded-3xl border border-[#e6d7c6] bg-[#faf5ee] p-5 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#e6d7c6] pb-3">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase text-[#5d6c7e]">
                    En destino: {result.destination.name}
                  </span>
                  <p className="font-display text-xl font-black text-[#162130]">
                    {result.destination.voltage}V · {result.destination.frequency}
                  </p>
                </div>
                <span className="rounded-full bg-[#162130] px-3 py-1 font-mono text-xs font-extrabold text-[#f2c598]">
                  Tipo {result.destination.plugs.join(" / ")}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {result.destination.plugs.map((plugCode) => {
                  const meta = PLUG_STANDARDS[plugCode];
                  return (
                    <div
                      key={plugCode}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#e6d7c6] bg-white p-3"
                    >
                      <PlugSocketSvg code={plugCode} />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-black text-[#162130]">
                          {meta.name}
                        </p>
                        <p className="text-[11px] font-semibold text-[#3a495c]">{meta.pins}</p>
                        <p className="mt-0.5 text-[11px] text-[#5d6c7e]">
                          {meta.grounded ? "Con toma de tierra" : "Sin tierra (2 polos)"} · Máx.{" "}
                          {meta.maxAmps}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/80 px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-[#5d6c7e]">
                  Tu origen ({result.origin.name.split(" (")[0]}):
                </span>
                <span className="font-mono font-bold text-[#162130]">
                  Tipo {result.origin.plugs.join("/")} · {result.origin.voltage}V ·{" "}
                  {result.origin.frequency}
                </span>
              </div>
            </div>

            {/* Right: Physical + Voltage Verdicts & Smart Amazon CTA */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Physical Plug Verdict */}
                <div
                  className={`rounded-3xl border p-5 ${
                    result.plugStatus === "compatible"
                      ? "border-emerald-300 bg-emerald-50/75"
                      : result.plugStatus === "partial"
                        ? "border-amber-300 bg-amber-50/75"
                        : "border-[#d95d39]/35 bg-[#fff5f0]"
                  }`}
                >
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#162130]/75">
                    1 · Compatibilidad Física
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-black leading-snug text-[#162130]">
                    {result.plugHeadline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#2d3b4e]">{result.plugDetail}</p>
                </div>

                {/* Voltage & Frequency Verdict */}
                <div
                  className={`rounded-3xl border p-5 ${
                    result.voltageStatus === "safe"
                      ? "border-emerald-300 bg-emerald-50/75"
                      : result.voltageStatus === "danger-burn"
                        ? "border-red-400 bg-red-50/90"
                        : "border-amber-300 bg-amber-50/75"
                  }`}
                >
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#162130]/75">
                    2 · Seguridad de Voltaje
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-black leading-snug text-[#162130]">
                    {result.voltageHeadline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#2d3b4e]">
                    {result.voltageDetail}
                  </p>
                </div>
              </div>

              {result.specialWarning && (
                <div className="rounded-2xl border border-[#f2c598] bg-[#fff9f2] px-4 py-3 text-xs font-semibold text-[#162130]">
                  <span className="font-black text-[#d95d39]">Nota clave de destino: </span>
                  {result.specialWarning}
                </div>
              )}

              {/* Recommended Amazon Product Box */}
              <div className="rounded-3xl bg-[#162130] p-5 text-[#faf5ee] sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5 min-w-0">
                    {region === "ES" && (liveRec?.image_medium_url || liveRec?.image_large_url) && (
                      <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 sm:flex">
                        <img
                          src={liveRec.image_medium_url || liveRec.image_large_url || ""}
                          alt={result.recommendedTitle}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#f2c598]">
                        Recomendación Exacta para {result.origin.name.split(" (")[0]} →{" "}
                        {result.destination.name.split(" (")[0]}
                      </span>
                      <h4 className="mt-1 font-display text-lg font-black text-white">
                        {result.recommendedTitle}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#d9e1eb]/85">
                        {result.recommendedSubtitle}
                      </p>
                      {region === "ES" && liveRec && liveRec.price_display && !liveRec.is_out_of_stock && (
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span className="font-display text-base font-black text-[#f2c598]">
                            {liveRec.price_display}
                          </span>
                          {liveRec.list_price_display &&
                            liveRec.list_price_display !== liveRec.price_display && (
                              <span className="font-mono text-[11px] text-[#d9e1eb]/65 line-through">
                                {liveRec.list_price_display}
                              </span>
                            )}
                          {liveRec.savings_percentage && liveRec.savings_percentage > 0 && (
                            <span className="rounded-full bg-emerald-500 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                              -{liveRec.savings_percentage}%
                            </span>
                          )}
                          {liveRec.in_stock && (
                            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold text-emerald-300">
                              ✓ En stock
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <AmazonButton
                    queryES={result.recommendedQueryES}
                    queryUS={result.recommendedQueryUS}
                    asinES={region === "ES" ? liveRec?.asin : undefined}
                    liveUrl={region === "ES" ? liveRec?.detail_page_url || null : null}
                    priceDisplay={region === "ES" ? liveRec?.price_display || null : null}
                    live={region === "ES" && Boolean(liveRec)}
                    isOutOfStock={Boolean(region === "ES" && liveRec?.is_out_of_stock)}
                    label={
                      region === "ES" && liveRec?.price_display && !liveRec?.is_out_of_stock
                        ? `Ver en Amazon.es · ${liveRec.price_display}`
                        : "Ver en Amazon"
                    }
                    className="!bg-[#f2c598] !text-[#162130] hover:!bg-white shrink-0"
                  />
                </div>
                {region === "ES" && liveRec?.price_display && liveRec?.fetched_at && (
                  <p className="mt-2 text-[10px] text-[#d9e1eb]/65">
                    Precio en Amazon.es actualizado el {formatAmazonFetchedAt(liveRec.fetched_at)}. Sujeto a cambios.
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3.5 text-xs">
                  {destArticlePublished && (
                    <Link
                      href={`/${destArticlePublished}/`}
                      className="font-extrabold text-[#f2c598] underline underline-offset-4 hover:text-white"
                    >
                      Leer guía completa de {result.destination.name} →
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      openChat(
                        `Viajo desde ${result.origin.name} a ${result.destination.name} y quiero llevar ${
                          DEVICES.find((x) => x.id === device)?.label
                        }. ¿Qué adaptador o convertidor me recomiendas?`
                      )
                    }
                    className="font-bold text-[#d9e1eb] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Preguntar al Asesor IA sobre mi equipo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
