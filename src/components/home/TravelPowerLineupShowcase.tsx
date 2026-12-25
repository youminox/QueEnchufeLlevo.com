import Link from "next/link";

const LINEUP = [
  {
    id: "universales",
    scriptLabel: "Todo en uno (+200 países)",
    badge: "35W · 65W · 100W · 140W GaN",
    title: "Adaptadores Universales",
    desc: "TESSAN TS-WTA04, EPICKA TA-105 Max, SKROSS PRO Light 3 polos, Anker Nano Travel y MOMAX 1-World con cable retráctil.",
    href: "/categoria/adaptadores-universales/",
    bg: "bg-[#f6d98e]",
    scale: "lg:scale-95",
    code: "US/UK/EU/AU",
  },
  {
    id: "voltaje",
    scriptLabel: "Protección 220V ↔ 110V",
    badge: "Onda Pura · Toroidal · Dual Voltage",
    title: "Convertidores de Voltaje",
    desc: "BESTEK 300W onda sinusoidal pura, Ceptics PC-200D toroidal, DOACE 350W y secadores/planchas bivoltaje reales.",
    href: "/categoria/convertidores-de-voltaje/",
    bg: "bg-[#f2c598]",
    scale: "lg:scale-105 lg:-translate-y-3",
    code: "220V ↔ 110V",
  },
  {
    id: "energia",
    scriptLabel: "Vuelos y Cruceros",
    badge: "GaN 100W · <100Wh IATA · Non-Surge",
    title: "Cargadores y Power Banks",
    desc: "Anker Prime 100W/200W, UGREEN Nexode 145W, Baseus Blade HD, regletas para cruceros sin sobretensión y cables 240W.",
    href: "/categoria/baterias-externas-avion/",
    bg: "bg-[#eaab96]",
    scale: "lg:scale-95",
    code: "< 100 Wh",
  },
];

export default function TravelPowerLineupShowcase() {
  return (
    <section
      id="pilares-energia"
      className="relative overflow-hidden bg-[#faf5ee] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 hidden h-16 w-16 items-center justify-center rounded-full bg-[#f2c598]/55 font-mono text-xs font-black text-[#162130]/45 blur-[1px] lg:flex"
      >
        230V
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 hidden h-20 w-20 items-center justify-center rounded-full bg-[#f6d98e]/55 font-mono text-xs font-black text-[#162130]/45 blur-[1px] lg:flex"
      >
        110V
      </div>

      <div className="wrap relative z-10">
        <div className="mx-auto max-w-3xl text-center reveal">
          <h2 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#162130] sm:text-6xl">
            Energía segura para cada escala, hotel y continente.
            <span className="mt-1 block text-[#d95d39]">
              ¿Qué necesitas meter en tu maleta?
            </span>
          </h2>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {LINEUP.map((item, idx) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="mb-3 flex flex-col items-center">
                <span className="font-script-note text-2xl font-bold text-[#162130]">
                  {item.scriptLabel}
                </span>
                <svg
                  width="36"
                  height="26"
                  viewBox="0 0 36 26"
                  fill="none"
                  className="text-[#162130]"
                  aria-hidden="true"
                >
                  <path
                    d={
                      idx === 0
                        ? "M6 2C12 10 18 16 24 22M24 22L16 21M24 22L23 14"
                        : idx === 2
                          ? "M30 2C24 10 18 16 12 22M12 22L20 21M12 22L13 14"
                          : "M18 2V22M18 22L12 16M18 22L24 16"
                    }
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link
                href={item.href}
                className={`qell-card group flex h-full w-full flex-col justify-between rounded-[2.25rem] ${item.bg} p-7 text-left shadow-md ${item.scale}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-black text-[#162130]">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#162130]/75">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-black tracking-tight text-[#162130] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#243245]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-[#162130]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#162130] text-[#faf5ee] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  <span>Explorar comparativas</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
