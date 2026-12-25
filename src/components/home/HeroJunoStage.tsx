"use client";

import Link from "next/link";
import { scrollToCalculator } from "@/lib/chat-constants";

export default function HeroJunoStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Top oversized lowercase brand wordmark inspired by Juno */}
        <div className="text-center">
          <p className="font-display text-4xl font-black tracking-[-0.05em] text-[#162130] lowercase sm:text-6xl">
            queenchufellevo
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#3a495c]">
            Guía Eléctrica Mundial en Español · 195+ Países &amp; Comparativas Amazon
          </p>
        </div>

        {/* Main 2-column Juno composition: White Ring + Tilted Universal GaN Adapter + 3 Floating Badges (Left) | Stacked Two-Tone Display Headline + CTA (Right) */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-6">
            {/* Handwritten callout + curved arrow (top-left) */}
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-4">
              <p className="font-script-note text-xl font-bold leading-none text-[#162130] sm:text-2xl">
                Clavija exacta.
                <br />
                Cero sustos de voltaje.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#162130]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Signature Pure White Circular Ring */}
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Tilted 3D Universal GaN Travel Plug Adapter */}
              <div className="juno-adapter-float relative z-10 flex items-center justify-center">
                <svg
                  width="255"
                  height="310"
                  viewBox="0 0 255 310"
                  fill="none"
                  role="img"
                  aria-label="Ilustración 3D de adaptador universal de viaje GaN con clavijas deslizantes internacionales y puertos USB-C PD"
                  className="drop-shadow-[0_24px_30px_rgba(22,33,48,0.28)]"
                >
                  <defs>
                    <linearGradient id="adapterBody" x1="45" y1="65" x2="205" y2="255" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1E2E42" />
                      <stop offset="45%" stopColor="#162130" />
                      <stop offset="100%" stopColor="#0E1621" />
                    </linearGradient>
                    <linearGradient id="adapterTrim" x1="45" y1="65" x2="205" y2="65" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#D95D39" />
                      <stop offset="50%" stopColor="#F2A472" />
                      <stop offset="100%" stopColor="#B84424" />
                    </linearGradient>
                    <linearGradient id="metalProng" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#C4CDD8" />
                      <stop offset="45%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#8E9BAB" />
                    </linearGradient>
                  </defs>

                  {/* Top Retractable International Prongs (UK/EU/US Style) */}
                  <rect x="82" y="20" width="16" height="46" rx="4" fill="url(#metalProng)" />
                  <rect x="119" y="12" width="17" height="54" rx="4" fill="url(#metalProng)" />
                  <rect x="157" y="20" width="16" height="46" rx="4" fill="url(#metalProng)" />
                  {/* Insulated sleeves on prongs */}
                  <rect x="82" y="44" width="16" height="20" fill="#2A3A4E" />
                  <rect x="157" y="44" width="16" height="20" fill="#2A3A4E" />

                  {/* Main Adapter Chassis */}
                  <rect x="46" y="60" width="163" height="208" rx="28" fill="url(#adapterBody)" />
                  {/* Specular highlight */}
                  <rect x="58" y="68" width="12" height="190" rx="6" fill="#FFFFFF" opacity="0.1" />
                  {/* Coral-Amber Accent Band */}
                  <rect x="46" y="60" width="163" height="34" rx="22" fill="url(#adapterTrim)" />
                  <rect x="46" y="78" width="163" height="16" fill="url(#adapterTrim)" />

                  {/* Top Label */}
                  <text
                    x="127"
                    y="82"
                    textAnchor="middle"
                    fill="#162130"
                    fontFamily="monospace"
                    fontSize="12"
                    fontWeight="900"
                    letterSpacing="1.6"
                  >
                    100–240V · GaN 100W
                  </text>

                  {/* Universal Multi-Standard Socket Face */}
                  <rect x="70" y="108" width="114" height="84" rx="16" fill="#0C131D" stroke="#31445B" strokeWidth="2" />
                  {/* Left & Right Universal Slots (US/EU/UK/AU) */}
                  <rect x="88" y="124" width="14" height="34" rx="4" fill="#F2C598" opacity="0.9" />
                  <rect x="152" y="124" width="14" height="34" rx="4" fill="#F2C598" opacity="0.9" />
                  {/* Angled Type I Slots */}
                  <rect x="94" y="138" width="8" height="22" rx="3" transform="rotate(-24 94 138)" fill="#D95D39" />
                  <rect x="152" y="135" width="8" height="22" rx="3" transform="rotate(24 152 135)" fill="#D95D39" />
                  {/* Ground Slot */}
                  <rect x="121" y="164" width="12" height="18" rx="4" fill="#F2C598" opacity="0.85" />

                  {/* Bottom USB-C PD + USB-A Fast Charging Bay */}
                  <rect x="68" y="206" width="118" height="44" rx="12" fill="#213146" />
                  {/* 2 USB-C Ports */}
                  <rect x="82" y="220" width="24" height="10" rx="5" fill="#0A1019" stroke="#F2C598" strokeWidth="1.5" />
                  <rect x="114" y="220" width="24" height="10" rx="5" fill="#0A1019" stroke="#F2C598" strokeWidth="1.5" />
                  {/* 1 USB-A Port */}
                  <rect x="148" y="218" width="26" height="14" rx="3" fill="#0A1019" stroke="#D95D39" strokeWidth="1.5" />
                  <text
                    x="127"
                    y="244"
                    textAnchor="middle"
                    fill="#F2C598"
                    fontFamily="monospace"
                    fontSize="8.5"
                    fontWeight="800"
                    letterSpacing="1"
                  >
                    PD 3.1 · US / UK / EU / AU
                  </text>

                  {/* Side Sliding Knob Indicator */}
                  <rect x="209" y="114" width="12" height="38" rx="5" fill="#D95D39" />
                  <rect x="209" y="162" width="10" height="26" rx="4" fill="#F2C598" />
                </svg>
              </div>

              {/* 3 Floating Cream Circular Stat Badges overlapping the left arc of the white ring */}
              <div className="juno-badge-float-1 absolute -left-2 top-[22%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6ede2] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#162130] sm:text-xl">
                  195+
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#3a495c]">
                  países
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[52%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6ede2] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#162130] sm:text-xl">
                  A – O
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#3a495c]">
                  15 tipos IEC
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6ede2] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-base font-black leading-none text-[#162130] sm:text-lg">
                  100–240V
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#3a495c]">
                  voltaje real
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Copy + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(22,33,48,0.08)]">
                EL ENCHUFE
              </span>
              <span className="block text-[#162130]">EXACTO PARA</span>
              <span className="block text-[#162130]">TU VIAJE</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#243245] sm:text-lg">
              Selecciona tu país de origen y destino para comprobar al instante las clavijas, el voltaje (110V vs 230V) y si te basta un adaptador universal GaN o necesitas convertidor de corriente para no quemar tus equipos.
            </p>

            {/* Hand-drawn white wavy underline inspired by Juno */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCalculator()}
                className="inline-flex items-center gap-3 rounded-full bg-[#162130] px-6 py-3.5 text-sm font-extrabold text-[#faf5ee] shadow-lg hover:bg-[#24364d] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f2c598] text-xs font-black text-[#162130]">
                  →
                </span>
                <span>Comprobar Origen → Destino</span>
              </button>

              <a
                href="#analisis-visuales"
                className="inline-flex items-center gap-2 rounded-full bg-[#f6ede2] px-5 py-3.5 text-sm font-extrabold text-[#162130] hover:bg-white transition-colors"
              >
                <span>Ver Top 20 Comparativas</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#2d3b4e]">
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ {imagesCount} análisis visuales Amazon
              </span>
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ España y Latinoamérica
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno-inspired Pill Navigation Strip inside Hero */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#162130]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#calculadora-enchufes"
              className="rounded-full bg-[#e6b384] px-4 py-2 text-xs font-extrabold text-[#162130] hover:bg-[#162130] hover:text-[#faf5ee] transition-colors"
            >
              Calculadora
            </a>
            <a
              href="#reglas-electricas"
              className="rounded-full bg-[#e6b384] px-4 py-2 text-xs font-extrabold text-[#162130] hover:bg-[#162130] hover:text-[#faf5ee] transition-colors"
            >
              Claves Voltaje
            </a>
            <a
              href="#pilares-energia"
              className="rounded-full bg-[#e6b384] px-4 py-2 text-xs font-extrabold text-[#162130] hover:bg-[#162130] hover:text-[#faf5ee] transition-colors"
            >
              Equipamiento
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#e6b384] px-4 py-2 text-xs font-extrabold text-[#162130] hover:bg-[#162130] hover:text-[#faf5ee] transition-colors"
            >
              Top 20 Análisis
            </a>
          </div>

          <Link
            href="/calculadora/"
            className="inline-flex items-center gap-2 rounded-full bg-[#f6ede2] py-1.5 pl-1.5 pr-4 text-xs font-extrabold text-[#162130] shadow-xs hover:bg-white transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#162130] text-xs text-[#faf5ee]">
              →
            </span>
            <span>Abrir Calculadora Completa</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
