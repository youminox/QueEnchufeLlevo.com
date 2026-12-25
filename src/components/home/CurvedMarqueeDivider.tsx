const TICKER_ITEMS = [
  "TIPO G REINO UNIDO & DUBÁI (230V · FUSIBLE 13A)",
  "JAPÓN 100V (50 Hz TOKIO · 60 Hz OSAKA)",
  "EE. UU. & MÉXICO TIPO A/B (120V–127V)",
  "ADAPTADORES GaN 65W / 100W / 140W",
  "CONVERTIDORES ONDA PURA 220V ↔ 110V",
  "POWER BANKS CABINA AVIÓN (< 100 Wh IATA)",
  "REGLETAS CRUCERO SIN PROTECTOR DE PICOS",
  "SUIZA TIPO J · ITALIA TIPO L · SUDÁFRICA TIPO M",
  "ANKER · UGREEN · TESSAN · EPICKA · SKROSS · BASEUS",
  "ETIQUETA INPUT 100–240V ~ 50/60 Hz",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden bg-[#faf5ee]">
      <div className="h-8 bg-[#f2c598]" aria-hidden="true" />

      <div className="relative -mt-6">
        <div
          className="relative -mx-8 -rotate-1 bg-[#162130] py-4 shadow-md sm:py-5"
          style={{ borderRadius: "100% 100% 0 0 / 28px 28px 0 0" }}
        >
          <div className="juno-marquee-track flex items-center gap-8 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider text-[#faf5ee] sm:text-base">
            {repeated.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#f2c598]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap pt-5 text-center">
        <p className="font-script-note text-2xl font-bold text-[#162130] sm:text-3xl">
          comprueba tu viaje en 5 segundos antes de cerrar la maleta
        </p>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="mx-auto mt-1 text-[#162130]"
          aria-hidden="true"
        >
          <path
            d="M16 4C14 12 18 19 16 27M16 27L10 21M16 27L22 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
