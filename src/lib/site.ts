export const SITE_DOMAIN = "QueEnchufeLlevo.com";
export const SITE_NAME = "Qué Enchufe Llevo";
export const SITE_URL = "https://queenchufellevo.com";
export const SITE_TAGLINE =
  "Compatibilidad de Enchufes y Voltaje por País, Adaptadores Universales GaN y Comparativas en Amazon";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-25";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "adaptadores-universales",
    name: "Adaptadores Universales de Viaje y GaN",
    shortName: "Adaptadores Universales",
    icon: "🔌",
    badge: "TESSAN · EPICKA · SKROSS · Anker · MOMAX · LENCENT",
    accent: "#D95D39",
    description:
      "Rankings, análisis individuales y duelos directos de adaptadores universales todo en uno (+200 países), con puertos USB-C PD y tecnología GaN de 35W a 170W para cargar móviles y portátiles.",
    seoTitle: "Adaptadores Universales de Viaje y GaN (65W, 100W y 140W)",
    seoDescription:
      "Compara TESSAN TS-WTA04, EPICKA TA-105 Max, SKROSS PRO Light, Anker Nano Travel Adapter, LENCENT y MOMAX 1-World en Amazon España y USA/Latam.",
  },
  {
    id: "adaptadores-por-tipo-enchufe",
    name: "Adaptadores por Tipo de Clavija IEC (A–O)",
    shortName: "Por Tipo de Enchufe",
    icon: "🌍",
    badge: "Tipo G (UK) · Tipo A/B (USA/JP) · Tipo I · J · L · M · N",
    accent: "#1F7A5C",
    description:
      "Adaptadores específicos con y sin toma de tierra real (3 polos) para países con clavijas especiales como Reino Unido (G), EE. UU./Japón (A/B), Australia (I), Suiza (J), Italia (L), Sudáfrica (M) y Brasil (N).",
    seoTitle: "Adaptadores Específicos por Tipo de Enchufe (G, A/B, I, J, L, D, M, N)",
    seoDescription:
      "Elige el adaptador exacto con toma de tierra para Reino Unido, Estados Unidos, Japón, Italia, Suiza, Sudáfrica, Australia, Brasil e India.",
  },
  {
    id: "convertidores-de-voltaje",
    name: "Convertidores de Voltaje 220V ↔ 110V y Bivoltaje",
    shortName: "Convertidores de Voltaje",
    icon: "⚡",
    badge: "BESTEK 300W · Ceptics Toroidal · DOACE · Dual Voltage",
    accent: "#C96A2B",
    description:
      "Transformadores Step-Down (220V a 110V) y bidireccionales de onda sinusoidal pura para equipos sensibles o CPAP, además de secadores, planchas y hervidores Dual Voltage (110–240V).",
    seoTitle: "Convertidores y Transformadores de Voltaje 220V ↔ 110V de Viaje",
    seoDescription:
      "Compara BESTEK 300W onda pura, Ceptics PC-200D toroidal, DOACE 350W, Bronson++ Step-Up/Down y electrodomésticos Dual Voltage para viajar seguro.",
  },
  {
    id: "cargadores-gan-viaje",
    name: "Cargadores Internacionales GaN y Carga Qi2",
    shortName: "Cargadores GaN",
    icon: "🔋",
    badge: "Anker Prime · UGREEN Nexode · Baseus GaN5 · Belkin Pro",
    accent: "#28598A",
    description:
      "Cargadores multipuerto ultracompactos bivoltaje (100–240V) de 45W a 160W, kits con cabezales intercambiables EU/UK/US y estaciones inalámbricas plegables 3 en 1 con certificación Qi2.",
    seoTitle: "Cargadores GaN Multipuerto de Viaje (Anker, UGREEN, Baseus y Belkin)",
    seoDescription:
      "Analizamos Anker Prime 100W/160W, UGREEN Nexode 65W/100W/140W, Baseus GaN5 Pro, Belkin BoostCharge Pro y estaciones plegables Qi2 3 en 1.",
  },
  {
    id: "baterias-externas-avion",
    name: "Power Banks Aptas para Avión (< 100 Wh)",
    shortName: "Power Banks Avión",
    icon: "✈️",
    badge: "Anker Prime 20K/27K · UGREEN 145W · Baseus Blade · INIU",
    accent: "#3B6C58",
    description:
      "Baterías externas verificadas bajo el límite legal IATA/TSA de 100 Wh para equipaje de mano: modelos de 10,000 a 27,650 mAh con carga rápida de portátil y magnéticas MagSafe Qi2.",
    seoTitle: "Baterías Externas y Power Banks (< 100 Wh) Aptas para Cabina de Avión",
    seoDescription:
      "Comparativas de Anker Prime 200W/250W, UGREEN Nexode 145W/200W, Baseus Blade 100W, INIU B63 y MagSafe Qi2 aprobadas para volar en cabina.",
  },
  {
    id: "regletas-cables-accesorios-viaje",
    name: "Regletas de Crucero, Cables 240W y Organizadores",
    shortName: "Regletas y Cables",
    icon: "🧳",
    badge: "Cruise Non-Surge · Cables USB-C 240W · BAGSMART · tomtoc",
    accent: "#6B4F70",
    description:
      "Regletas compactas sin protector contra sobretensiones autorizadas en cruceros (Anker 321, TESSAN TS-105), cables USB-C E-Marker de 100W/240W, bloqueadores Juice Jacking y tech pouches.",
    seoTitle: "Regletas para Cruceros y Hoteles, Cables USB-C 240W y Organizadores Tech",
    seoDescription:
      "Descubre las regletas aprobadas para cruceros sin surge protector, mejores cables USB-C trenzados y retráctiles, y organizadores BAGSMART y tomtoc.",
  },
  {
    id: "enchufes-por-pais",
    name: "Qué Enchufe Se Usa por País y Destino",
    shortName: "Enchufes por País",
    icon: "🗺️",
    badge: "72 Países Top · Matriz España + Latam · Voltaje y Hz",
    accent: "#162130",
    description:
      "Guías actualizadas país por país con tipo exacto de tomacorriente IEC, voltaje nominal, frecuencia y matriz de compatibilidad si viajas desde España, México, Colombia, Argentina, Chile o Perú.",
    seoTitle: "Qué Enchufe Se Usa en Cada País del Mundo: Voltaje y Adaptador",
    seoDescription:
      "Consulta qué clavija, voltaje y adaptador necesitas en EE. UU., Reino Unido, Japón, Italia, Suiza, Tailandia, México, Brasil, Argentina, Dubái y +60 destinos.",
  },
  {
    id: "guias-electricidad-viaje",
    name: "Guías de Voltaje, Avión, Cruceros y Equipos",
    shortName: "Guías Eléctricas",
    icon: "📘",
    badge: "110V vs 220V · Dyson/GHD · CPAP · IATA 100Wh · GaN",
    accent: "#9B462C",
    description:
      "Respuestas técnicas definitivas sobre bivoltaje 100–240V, 50 Hz vs 60 Hz, por qué se quema la Dyson Airwrap en otro voltaje, normativa IATA de baterías, cruceros, fusibles y seguridad USB.",
    seoTitle: "Guías Técnicas de Electricidad en Viajes: Voltaje, Avión y Dispositivos",
    seoDescription:
      "Aprende la diferencia entre adaptador y convertidor, leer etiquetas 100–240V, viajar con CPAP o planchas de pelo y cumplir normas aéreas y de cruceros.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
