"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "⚡",
    title: "ADAPTADOR ≠ VOLTAJE",
    doodle: "squiggle",
    text: "Un adaptador universal solo cambia la forma física de las clavijas, nunca reduce 230V a 110V. Conectar un aparato de voltaje único sin transformador lo quema al instante.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🔍",
    title: "ETIQUETA 100–240V",
    doodle: "zigzag",
    text: "Revisa la letra pequeña de tu cargador: si dice INPUT 100-240V ~ 50/60Hz (móviles, MacBook, cámaras), es bivoltaje mundial y solo necesitas adaptador físico.",
  },
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "🚀",
    title: "POTENCIA GaN USB-C",
    doodle: "heart",
    text: "Un único adaptador o cargador GaN de 65W–140W reemplaza 3 ladrillos pesados en la maleta, cargando portátil, smartphone y power bank a velocidad máxima.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "✈️",
    title: "AVIÓN Y CRUCEROS",
    doodle: "cross",
    text: "Las baterías externas (< 100 Wh) siempre van en cabina, jamás facturadas. Y en cruceros solo pasan regletas SIN protector contra sobretensiones.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#162130" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#162130" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#162130" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#162130" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickyAdapterScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tiltDeg, setTiltDeg] = useState(-8);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setTiltDeg(Math.sin(progress * Math.PI * 2) * 11);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="reglas-electricas"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#faf5ee] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path behind the sticky adapter (Juno signature) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="text-center mb-10">
          <span className="font-script-note text-2xl font-bold text-[#d95d39]">
            protege tus dispositivos en cualquier continente
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            4 Reglas de Oro Antes de Enchufar en el Extranjero
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards (1 & 3) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#f2c598] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(22,33,48,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#162130]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Animated Travel Adapter */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${tiltDeg.toFixed(2)}deg)` }}
              >
                <svg
                  width="195"
                  height="300"
                  viewBox="0 0 195 300"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_28px_32px_rgba(22,33,48,0.22)]"
                >
                  <rect x="64" y="14" width="14" height="36" rx="4" fill="#CBD5E1" />
                  <rect x="117" y="14" width="14" height="36" rx="4" fill="#CBD5E1" />
                  <rect x="28" y="46" width="139" height="222" rx="24" fill="#162130" />
                  <rect x="28" y="46" width="139" height="44" rx="22" fill="#D95D39" />
                  <rect x="28" y="70" width="139" height="20" fill="#D95D39" />
                  <text x="97" y="74" textAnchor="middle" fill="#FAF5EE" fontFamily="monospace" fontSize="12" fontWeight="900">
                    100–240V · GaN
                  </text>
                  <rect x="52" y="108" width="90" height="72" rx="14" fill="#0B111A" stroke="#31445B" strokeWidth="2" />
                  <rect x="67" y="124" width="11" height="28" rx="3" fill="#F2C598" />
                  <rect x="116" y="124" width="11" height="28" rx="3" fill="#F2C598" />
                  <rect x="92" y="154" width="10" height="16" rx="3" fill="#D95D39" />
                  <text x="97" y="212" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="16" fontWeight="900">
                    queenchufellevo
                  </text>
                  <text x="97" y="236" textAnchor="middle" fill="#F2C598" fontFamily="monospace" fontSize="10" fontWeight="700">
                    195+ PAÍSES · IEC A–O
                  </text>
                </svg>
              </div>
              <p className="mt-4 font-script-note text-2xl font-bold text-[#162130]">
                viaja conectado sin riesgos
              </p>
            </div>
          </div>

          {/* Right Alternating Cards (2 & 4) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#f2c598] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(22,33,48,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#162130]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
