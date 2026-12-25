#!/usr/bin/env node
/**
 * Master SEO Plan Generator for QueEnchufeLlevo.com
 * Produces EXACTLY 230 zero-cannibalization articles (130 transactional + 100 informational):
 * - Transactional (130): 52 single-product + 34 product-type + 18 vs-comparison + 14 top-ranking + 12 brand
 * - Informational (100): 72 country/destination guides + 28 technical/airline/cruise/appliance guides
 * - Images: EXACTLY 20 requiresImage=true transactional articles (all Day-1 indexed)
 * - Launch Day-1 (20%): 46 indexed articles (2026-12-25), 5-6 per cluster across all 8 clusters
 * - Vault Drip (80%): 184 vault articles distributed across 120 days (2026-12-26..2027-04-24)
 *   at 20% monthly (~46/month), max 2/day, 0 same-cluster daily collisions, Round-Robin alternating types.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-25";

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

// ---------------------------------------------------------------------------
// 1. TRANSACTIONAL ARTICLES (EXACTLY 130)
// ---------------------------------------------------------------------------

// 1A. TOP-RANKING (14 total: 10 with image + 4 without image)
const TOP_RANKINGS = [
  {
    slug: "mejores-adaptadores-enchufe-universales-viaje",
    cluster: "adaptadores-universales",
    primaryKeyword: "mejores adaptadores de enchufe universales para viajar",
    secondaryKeywords: ["adaptador universal viaje amazon", "adaptador enchufe internacional", "mejor adaptador viaje mundial", "adaptador clavijas europa usa uk"],
    title: "Mejores Adaptadores de Enchufe Universales para Viajar (Comparativa)",
    metaDescription: "Comparamos los mejores adaptadores de enchufe universales en Amazon (TESSAN, EPICKA, SKROSS, Anker y MOMAX) para viajar a +200 países con seguridad.",
    amazonBrandsModels: ["TESSAN TS-WTA04 100W GaN", "EPICKA TA-105 Max 75W", "SKROSS PRO Light USB AC45PD", "Anker Nano Travel Adapter 5-in-1", "LENCENT PA055W 65W GaN"],
    requiresImage: true,
    uniqueVisualBrief: "Sleek matte charcoal universal travel power adapter with extended metallic international prongs resting beside a leather passport cover and coiled USB-C cable on a sunlit oak hotel desk",
    day1: true,
  },
  {
    slug: "mejores-adaptadores-viaje-gan-carga-rapida-portatil",
    cluster: "adaptadores-universales",
    primaryKeyword: "mejores adaptadores de viaje gan carga rapida portatil",
    secondaryKeywords: ["adaptador universal gan 65w 100w", "adaptador viaje macbook usb c", "adaptador enchufe pd 3.0", "mejor adaptador gan viaje"],
    title: "Mejores Adaptadores de Viaje GaN (65W a 140W) para Portátil",
    metaDescription: "Ranking de los mejores adaptadores universales con tecnología GaN de 65W, 100W y 140W para cargar tu MacBook, laptop y móvil en cualquier país.",
    amazonBrandsModels: ["TESSAN TS-WTA04 100W GaN", "MOMAX 1-World 140W GaN", "LENCENT 65W GaN PA055W", "EPICKA TA-105 Max 75W GaN", "UGREEN Nexode Universal 65W GaN"],
    requiresImage: true,
    uniqueVisualBrief: "Compact high-wattage GaN travel adapter plugged into a minimalist wall outlet charging an aluminum ultrabook laptop and smartphone via braided USB-C cords in a bright lounge",
    day1: true,
  },
  {
    slug: "mejores-convertidores-transformadores-voltaje-220v-a-110v",
    cluster: "convertidores-de-voltaje",
    primaryKeyword: "mejores convertidores de voltaje 220v a 110v para viaje",
    secondaryKeywords: ["transformador 220v a 110v viaje", "convertidor voltaje europa a estados unidos", "step down converter 220 a 110", "mejor transformador viaje amazon"],
    title: "Mejores Convertidores y Transformadores de Voltaje 220V a 110V",
    metaDescription: "Guía comparativa de los mejores convertidores de voltaje 220V a 110V (BESTEK, Ceptics, DOACE y FOVAL) para usar aparatos americanos en Europa sin quemarlos.",
    amazonBrandsModels: ["BESTEK MRJ201GU 300W Pure Sine Wave", "Ceptics PC-200D 200W Toroidal", "DOACE 350W Pure Sine Wave Converter", "FOVAL 200W Travel Voltage Converter", "BESTEK 2000W Heavy Duty"],
    requiresImage: true,
    uniqueVisualBrief: "Compact step-down travel voltage converter with interchangeable international plug heads and subtle status LEDs placed neatly on a clean limestone hotel dresser",
    day1: true,
  },
  {
    slug: "mejores-cargadores-gan-viaje-multipuerto-usb-c",
    cluster: "cargadores-gan-viaje",
    primaryKeyword: "mejores cargadores gan multipuerto usb c para viaje",
    secondaryKeywords: ["cargador viaje usb c gan", "cargador internacional 100 240v", "cargador multipuerto anker ugreen baseus", "cargador rapido viaje varios dispositivos"],
    title: "Mejores Cargadores GaN Multipuerto para Viajar (Anker, UGREEN, Baseus)",
    metaDescription: "Comparamos los mejores cargadores internacionales GaN de 65W a 160W (bivoltaje 100-240V) de Anker, UGREEN, Baseus y Belkin para viajar ligero.",
    amazonBrandsModels: ["Anker Prime 100W GaN A2688", "UGREEN Nexode 100W 4-Port", "Baseus GaN5 Pro 100W", "Belkin BoostCharge Pro 108W", "Anker 735 Nano II 65W"],
    requiresImage: true,
    uniqueVisualBrief: "Trio of compact matte-black and silver GaN multi-port USB-C wall chargers arranged beside foldable plugs and travel pouch on warm walnut wood",
    day1: true,
  },
  {
    slug: "mejores-baterias-externas-power-bank-avion-100wh",
    cluster: "baterias-externas-avion",
    primaryKeyword: "mejores baterias externas power bank para avion",
    secondaryKeywords: ["power bank apta para avion 100wh", "mejor bateria externa viaje 20000mah", "power bank portatil cabina avion", "bateria externa anker ugreen avion"],
    title: "Mejores Baterías Externas (Power Banks < 100 Wh) Aptas para Avión",
    metaDescription: "Selección verificada de las mejores power banks aprobadas para cabina de avión (bajo 100 Wh IATA) de Anker, UGREEN, Baseus e INIU para móvil y portátil.",
    amazonBrandsModels: ["Anker Prime 20000mAh 200W A1336", "UGREEN Nexode 20000mAh 145W", "Anker Prime 27650mAh 250W", "Baseus Blade HD 20000mAh 100W", "INIU B63 25000mAh 100W"],
    requiresImage: true,
    uniqueVisualBrief: "Modern anodized aluminum high-capacity cabin power bank next to wireless earbuds and boarding pass sleeve on a minimalist airport lounge side table",
    day1: true,
  },
  {
    slug: "mejores-regletas-viaje-cruceros-sin-sobretension",
    cluster: "regletas-cables-accesorios-viaje",
    primaryKeyword: "mejores regletas de viaje para cruceros sin sobretension",
    secondaryKeywords: ["regleta aprobada crucero sin surge", "multicontacto viaje usb c", "regleta compacta hotel viaje", "regleta no surge protector amazon"],
    title: "Mejores Regletas de Viaje para Cruceros y Hoteles (Sin Sobretensión)",
    metaDescription: "Las mejores regletas compactas sin protector contra sobretensiones permitidas en cruceros (Anker 321, TESSAN TS-105, NTONPOWER) con puertos USB y cable plano.",
    amazonBrandsModels: ["Anker 321 Power Strip Cube A9135", "TESSAN TS-105 Cruise Power Strip", "NTONPOWER Mini Travel Power Strip", "Anker Nano Charging Station 67W", "TESSAN TS-1016 Flat Plug"],
    requiresImage: true,
    uniqueVisualBrief: "Compact white and slate cube travel power strip with flat angled plug and multiple USB ports sitting cleanly on a bright coastal cabin nightstand",
    day1: true,
  },
  {
    slug: "mejores-cables-usb-c-carga-rapida-240w-viaje",
    cluster: "regletas-cables-accesorios-viaje",
    primaryKeyword: "mejores cables usb c carga rapida 100w 240w para viaje",
    secondaryKeywords: ["cable usb c trenzado 240w", "cable carga rapida portatil viaje", "cable usb c e-marker anker ugreen belkin", "cable usb c retractil viaje"],
    title: "Mejores Cables USB-C de 100W y 240W para Viajar (Anker, UGREEN, Belkin)",
    metaDescription: "Comparamos los cables USB-C más resistentes y flexibles con chip E-Marker de 100W a 240W (trenzado, silicona y retráctil) para llevar siempre en la maleta.",
    amazonBrandsModels: ["Anker Prime USB-C 240W", "Belkin BoostCharge Braided 240W CAB015", "UGREEN Nexode Retráctil 100W L531", "Anker 765 USB-C 140W", "Baseus Free2Pull 100W"],
    requiresImage: true,
    uniqueVisualBrief: "Neatly coiled dark braided nylon USB-C cables with brushed aluminum connectors and leather cable ties arranged on pale travertine stone",
    day1: true,
  },
  {
    slug: "mejores-organizadores-cables-accesorios-viaje",
    cluster: "regletas-cables-accesorios-viaje",
    primaryKeyword: "mejores organizadores de cables y cargadores para viaje",
    secondaryKeywords: ["estuche organizador cables viaje", "bolsa tecnologia viaje tech pouch", "organizador cargadores maleta bagsmart tomtoc", "funda cables usb viaje"],
    title: "Mejores Organizadores de Cables y Cargadores de Viaje (Tech Pouches)",
    metaDescription: "Analizamos los mejores estuches organizadores de cables, adaptadores y power banks (BAGSMART, tomtoc, Peak Design y UGREEN) para viajar sin enredos.",
    amazonBrandsModels: ["BAGSMART Organizador Doble Capa", "tomtoc Navigator-T13 Tech Pouch", "Peak Design Tech Pouch", "UGREEN Estuche Rígido Viaje", "Inateck Tech Organizer"],
    requiresImage: true,
    uniqueVisualBrief: "Open structured charcoal fabric travel tech organizer pouch showing neatly tucked wall charger, travel adapter, coiled braided cords, and portable battery on a bedroom desk",
    day1: true,
  },
  {
    slug: "mejores-cargadores-inalambricos-plegables-3-en-1-qi2-viaje",
    cluster: "cargadores-gan-viaje",
    primaryKeyword: "mejores cargadores inalambricos plegables 3 en 1 viaje qi2",
    secondaryKeywords: ["cargador plegable magsafe viaje", "estacion carga 3 en 1 plegable iphone apple watch", "cargador viaje qi2 15w", "cargador inalambrico compacto maleta"],
    title: "Mejores Cargadores Inalámbricos Plegables 3 en 1 Qi2 para Viaje",
    metaDescription: "Ranking de cargadores magnéticos plegables 3 en 1 con certificación Qi2 de 15W (Anker MagGo UFO, Belkin Travel Pad, UGREEN MagFlow) para cargar todo en hotel.",
    amazonBrandsModels: ["Anker MagGo 3-in-1 Foldable Qi2 UFO", "Belkin BoostCharge Pro 3-in-1 Qi2 Travel Pad", "UGREEN MagFlow Qi2 3-in-1", "Baseus Nomos Qi2 Foldable", "Mophie 3-in-1 Travel Charger"],
    requiresImage: true,
    uniqueVisualBrief: "Ultra-slim foldable three-panel magnetic wireless charging pad unfolded beside a smartphone and smartwatch on a refined minimalist hotel bedside table",
    day1: true,
  },
  {
    slug: "mejores-adaptadores-enchufe-reino-unido-tipo-g",
    cluster: "adaptadores-por-tipo-enchufe",
    primaryKeyword: "mejores adaptadores de enchufe para reino unido tipo g",
    secondaryKeywords: ["adaptador enchufe londres escocia", "adaptador tipo g europa a uk", "adaptador enchufe irlanda dubai singapur", "adaptador tipo g con fusible amazon"],
    title: "Mejores Adaptadores de Enchufe Tipo G (Reino Unido, Irlanda y Dubái)",
    metaDescription: "Comparamos los mejores adaptadores Tipo G (BS 1363 con fusible integrado) para viajar a Londres, Reino Unido, Irlanda, Malta, Dubái y Singapur.",
    amazonBrandsModels: ["TESSAN Adaptador Europa a Reino Unido Tipo G con USB", "LENCENT Adaptador UK Tipo G 4 en 1", "SKROSS Country Adapter Europe to UK", "Brennenstuhl Adaptador Viaje UK", "EPICKA Tipo G Compacto"],
    requiresImage: true,
    uniqueVisualBrief: "Clean close-up of a three rectangular-prong British Type G travel plug adapter with integrated USB ports resting on brushed slate next to a ceramic coffee cup",
    day1: true,
  },
  {
    slug: "mejores-adaptadores-viaje-con-toma-de-tierra-3-clavijas",
    cluster: "adaptadores-por-tipo-enchufe",
    primaryKeyword: "mejores adaptadores de viaje con toma de tierra 3 clavijas",
    secondaryKeywords: ["adaptador universal con toma de tierra", "adaptador schuko 3 polos viaje", "adaptador tierra portatil macbook", "skross pro adaptador con tierra"],
    title: "Mejores Adaptadores de Viaje con Toma de Tierra Real (3 Polos)",
    metaDescription: "Evita chispazos y hormigueo eléctrico en portátiles metálicos y equipos médicos con los mejores adaptadores de 3 polos con toma de tierra real.",
    amazonBrandsModels: ["SKROSS PRO Light World 3-Pole", "SKROSS PRO World & USB", "Ceptics Grounded World Adapter Kit", "Brennenstuhl Travel Adapter Grounded", "TESSAN Grounded Country Adapter"],
    requiresImage: false,
    uniqueVisualBrief: null,
    day1: true,
  },
  {
    slug: "mejores-transformadores-voltaje-110v-a-220v-step-up-down",
    cluster: "convertidores-de-voltaje",
    primaryKeyword: "mejores transformadores de voltaje 110v a 220v step up down",
    secondaryKeywords: ["transformador reversible 110v 220v", "elevador voltaje 110 a 220", "convertidor bidireccional voltaje amazon", "transformador aparatos europeos en usa"],
    title: "Mejores Transformadores Reversibles 110V ↔ 220V (Step-Up & Step-Down)",
    metaDescription: "Comparativa de transformadores bidireccionales Step-Up/Step-Down (Bronson++, Krieger, Yinleader) para llevar equipos europeos de 230V a EE. UU. o viceversa.",
    amazonBrandsModels: ["Bronson++ TI-500 Step-Up/Down", "Bronson++ TI-1000 Toroidal", "Krieger 1150W Voltage Transformer", "Yinleader VTF-1000W", "BESTEK 300W Travel Converter"],
    requiresImage: false,
    uniqueVisualBrief: null,
    day1: true,
  },
  {
    slug: "mejores-baterias-externas-magsafe-qi2-viaje",
    cluster: "baterias-externas-avion",
    primaryKeyword: "mejores baterias externas magsafe qi2 para viajar",
    secondaryKeywords: ["power bank magnetica qi2 viaje", "bateria magsafe 10000mah avion", "anker maggo qi2 vs ugreen", "power bank inalambrica viaje sin cables"],
    title: "Mejores Baterías Externas MagSafe y Qi2 para Viajar Sin Cables",
    metaDescription: "Ranking de las mejores power banks magnéticas Qi2 de 15W (Anker MagGo 10K, UGREEN MagFlow, Baseus Picogo y Belkin) con soporte plegable para vuelos.",
    amazonBrandsModels: ["Anker MagGo Power Bank 10K Qi2", "UGREEN Magnetic Power Bank Qi2 10000mAh", "Baseus Picogo Qi2 10000mAh", "Belkin BoostCharge Magnetic Qi2", "Anker MagGo Slim 10K"],
    requiresImage: false,
    uniqueVisualBrief: null,
    day1: true,
  },
  {
    slug: "mejores-kits-cargador-internacional-cabezales-intercambiables",
    cluster: "cargadores-gan-viaje",
    primaryKeyword: "mejores kits cargador internacional cabezales intercambiables",
    secondaryKeywords: ["cargador gan enchufes intercambiables eu uk us", "apple world travel adapter kit alternativa", "cargador viaje enchufe desmontable", "ugreen nexode pro cabezales viaje"],
    title: "Mejores Cargadores Internacionales con Cabezales Intercambiables",
    metaDescription: "Olvida adaptadores que se caen de la pared: comparamos los mejores cargadores GaN con clavijas intercambiables (EU/UK/US/AU) de UGREEN, Minix, Satechi y Apple.",
    amazonBrandsModels: ["UGREEN Nexode 65W Travel Kit", "MINIX NEO P3 100W GaN con adaptadores", "Satechi 145W USB-C 4-Port GaN Travel", "Apple World Travel Adapter Kit", "Anker 735 + Kit Cabezales"],
    requiresImage: false,
    uniqueVisualBrief: null,
    day1: true,
  },
];

// 1B. PRODUCT-TYPE (34 total: 3 with image + 31 without image)
const PRODUCT_TYPES = [
  {
    slug: "mejores-adaptadores-enchufe-estados-unidos-japon-tipo-a-b",
    cluster: "adaptadores-por-tipo-enchufe",
    primaryKeyword: "mejores adaptadores de enchufe para estados unidos y japon tipo a b",
    secondaryKeywords: ["adaptador enchufe europa a usa", "adaptador tipo a y b amazon", "adaptador enchufe canada mexico japon", "adaptador clavija plana usa"],
    title: "Mejores Adaptadores de Enchufe Tipo A y B (EE. UU., Canadá, México y Japón)",
    metaDescription: "Guía de compra de los mejores adaptadores Tipo A y B (clavijas planas) para viajar desde Europa o Sudamérica a Estados Unidos, Japón, Canadá y México.",
    amazonBrandsModels: ["TESSAN Adaptador Europa a USA Tipo B con USB", "LENCENT Adaptador USA/Japón 4 en 1", "SKROSS Country Adapter Europe to USA", "Ceptics Type B Grounded Adapter", "Anker Nano Travel Adapter"],
    requiresImage: true,
    uniqueVisualBrief: "Minimalist flat two-prong and grounded three-prong American Type A and B travel plug adapter beside sleek USB-C ports on warm natural sandstone",
    day1: true,
  },
  {
    slug: "mejores-adaptadores-enchufe-australia-china-argentina-tipo-i",
    cluster: "adaptadores-por-tipo-enchufe",
    primaryKeyword: "mejores adaptadores de enchufe tipo i australia china argentina",
    secondaryKeywords: ["adaptador enchufe australia nueva zelanda", "adaptador clavijas oblicuas tipo i", "adaptador enchufe argentina europa", "adaptador tipo i con usb amazon"],
    title: "Mejores Adaptadores de Enchufe Tipo I (Australia, Nueva Zelanda, China y Argentina)",
    metaDescription: "Comparamos los mejores adaptadores de clavijas planas en V (Tipo I) para viajar a Australia, Nueva Zelanda, China y Argentina con o sin puertos USB-C.",
    amazonBrandsModels: ["TESSAN Adaptador Tipo I Australia/China con USB", "SKROSS Country Adapter Europe to Australia/China", "LENCENT Adaptador Tipo I 5 en 1", "Ceptics Type I Grounded Pack", "EPICKA TA-105 Universal"],
    requiresImage: true,
    uniqueVisualBrief: "Close-up studio-daylight shot of an angled V-shaped three-prong Type I travel power adapter resting next to a minimalist notebook and compass on pale birch wood",
    day1: true,
  },
  {
    slug: "mejores-secadores-planchas-pelo-dual-voltage-viaje",
    cluster: "convertidores-de-voltaje",
    primaryKeyword: "mejores secadores y planchas de pelo dual voltage para viaje",
    secondaryKeywords: ["secador pelo bivoltaje 110 240v viaje", "plancha pelo dual voltage estados unidos europa", "secador plegable viaje voltaje dual", "babyliss conair remington dual voltage"],
    title: "Mejores Secadores y Planchas de Pelo Dual Voltage (110–240V) de Viaje",
    metaDescription: "Evita quemar tu secador o depender de transformadores pesados: comparamos los mejores secadores plegables y planchas bivoltaje reales (110–240V) en Amazon.",
    amazonBrandsModels: ["BaBylissPRO Nano Titanium Dual Voltage", "Remington D2400 Secador Viaje Bivoltaje", "Conair 1875W Worldwide Dual Voltage", "ghd Unplugged / Gold Universal Voltage", "Rowenta Nomad Dual Voltage"],
    requiresImage: true,
    uniqueVisualBrief: "Compact matte-black foldable dual-voltage travel hair dryer and sleek slim hair straightener arranged neatly beside a soft travel pouch on a sunlit marble vanity",
    day1: true,
  },
  // Remaining 31 product-type (no image)
  ["mejores-adaptadores-enchufe-suiza-tipo-j", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para suiza tipo j", "Mejores Adaptadores de Enchufe para Suiza (Tipo J de 3 Clavijas)", ["SKROSS Country Adapter Europe to Switzerland", "TESSAN Adaptador Suiza Tipo J con USB", "Brennenstuhl Adaptador Suiza", "Ceptics Switzerland Type J"]],
  ["mejores-adaptadores-enchufe-italia-tipo-l", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para italia tipo l", "Mejores Adaptadores de Enchufe para Italia y Chile (Tipo L)", ["SKROSS Country Adapter Europe to Italy", "TESSAN Adaptador Italia Tipo L USB", "Ceptics Italy Type L 3-Prong", "Brennenstuhl Adaptador Italia"]],
  ["mejores-adaptadores-enchufe-india-nepal-tipo-d", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para india y nepal tipo d", "Mejores Adaptadores de Enchufe Tipo D para India, Nepal y Sri Lanka", ["Ceptics India Type D Grounded Adapter", "TESSAN Adaptador Tipo D India con USB", "SKROSS Country Adapter India", "LENCENT Type D Travel Plug"]],
  ["mejores-adaptadores-enchufe-sudafrica-tipo-m", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para sudafrica tipo m", "Mejores Adaptadores Tipo M para Sudáfrica (Por Qué No Sirven los Universales)", ["TESSAN Adaptador Sudáfrica Tipo M con USB", "Ceptics South Africa Type M Heavy Duty", "SKROSS South Africa Type M", "Oreilet Type M Adapter"]],
  ["mejores-adaptadores-enchufe-brasil-tipo-n", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para brasil tipo n", "Mejores Adaptadores de Enchufe Tipo N para Brasil (10A y 20A)", ["Ceptics Brazil Type N Adapter", "SKROSS Country Adapter World to Brazil", "TESSAN Adaptador Brasil Tipo N", "Oreilet Type N 3-Pin"]],
  ["mejores-adaptadores-enchufe-israel-tipo-h", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para israel tipo h", "Mejores Adaptadores de Enchufe Tipo H para Israel", ["Ceptics Israel Type H Grounded Adapter", "TESSAN Type H Israel USB Adapter", "SKROSS World to Israel", "OREI Type H Israel Plug"]],
  ["mejores-adaptadores-enchufe-dinamarca-tipo-k", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para dinamarca tipo k", "Mejores Adaptadores Tipo K para Dinamarca y Groenlandia", ["SKROSS World to Denmark Type K", "Ceptics Denmark Type K", "TESSAN Adaptador Europeo Tipo C/F", "Brennenstuhl Travel Plug"]],
  ["mejores-adaptadores-enchufe-europa-schuko-tipo-e-f", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para europa tipo c e f schuko", "Mejores Adaptadores de Enchufe para Europa (Tipo C, E y F Schuko) desde América", ["TESSAN Adaptador América a Europa Tipo E/F con USB", "EPICKA European Travel Plug Type E/F", "Ceptics Europe Schuko Type E/F Grounded", "Anker Nano Travel Adapter"]],
  ["mejores-adaptadores-enchufe-tailandia-tipo-o", "adaptadores-por-tipo-enchufe", "mejores adaptadores de enchufe para tailandia tipo o", "Mejores Adaptadores de Enchufe para Tailandia (Tipo O, A y C)", ["TESSAN TS-WTA02 35W Universal", "EPICKA TA-105 Universal", "Ceptics Thailand Adapter", "LENCENT 65W GaN Universal"]],
  ["mejores-adaptadores-universales-baratos-menos-20-euros", "adaptadores-universales", "mejores adaptadores universales baratos menos de 20 euros", "Mejores Adaptadores Universales Baratos (Menos de 20 € / $20 en Amazon)", ["TESSAN TS-WTA01 4 USB", "LENCENT Adaptador Universal 4 USB", "EPICKA TA-105 Básico", "Brennenstuhl Universal Económico"]],
  ["mejores-adaptadores-viaje-100w-140w-macbook-pro", "adaptadores-universales", "mejores adaptadores viaje 100w 140w macbook pro", "Mejores Adaptadores Universales de 100W y 140W para MacBook Pro y Laptops", ["TESSAN TS-WTA04 100W GaN", "MOMAX 1-World 140W GaN", "MOMAX 1-World 170W GaN", "LENCENT 140W GaN Universal"]],
  ["mejores-adaptadores-enchufe-ultracompactos-mochileros", "adaptadores-universales", "mejores adaptadores enchufe ultracompactos mochileros", "Mejores Adaptadores de Enchufe Ultracompactos para Mochileros y Viaje Ligero", ["Anker Nano Travel Adapter 5-in-1", "SKROSS MUV Micro", "TESSAN Mini Flat Adapter", "MOMAX 1-World Mini 35W"]],
  ["mejores-convertidores-onda-sinusoidal-pura-cpap-electronica", "convertidores-de-voltaje", "mejores convertidores voltaje onda sinusoidal pura cpap", "Mejores Convertidores de Onda Sinusoidal Pura para CPAP y Electrónica Sensible", ["BESTEK MRJ201GU 300W Pure Sine Wave", "DOACE 350W Pure Sine Wave", "Ceptics PC-200D Toroidal", "FOVAL 230W Pure Sine"]],
  ["mejores-convertidores-2000w-secador-pelo-plancha-viaje", "convertidores-de-voltaje", "mejores convertidores voltaje 2000w secador pelo viaje", "Mejores Convertidores de 2000W para Secador de Pelo y Planchas (Pros y Límites)", ["BESTEK 2000W Travel Converter", "Ceptics 2000W Step-Down Converter", "DOACE 2000W Voltage Converter", "Mapambo 2000W Travel Converter"]],
  ["mejores-cargadores-gan-65w-compactos-viaje", "cargadores-gan-viaje", "mejores cargadores gan 65w compactos para viajar", "Mejores Cargadores GaN de 65W Compactos para Viajar con Portátil y Móvil", ["Anker 735 Nano II 65W", "UGREEN Nexode 65W GaN 3-Port", "Baseus GaN5 Pro 65W", "Belkin BoostCharge Pro 65W Dual GaN"]],
  ["mejores-cargadores-gan-100w-viaje-trabajo", "cargadores-gan-viaje", "mejores cargadores gan 100w viaje trabajo", "Mejores Cargadores GaN de 100W para Nómadas Digitales y Viajes de Trabajo", ["Anker Prime 100W GaN A2688", "UGREEN Nexode 100W 4-Port", "UGREEN Nexode Pro 100W", "Baseus GaN5 Pro 100W"]],
  ["mejores-cargadores-gan-140w-pd-3-1-portatiles", "cargadores-gan-viaje", "mejores cargadores gan 140w pd 3.1 viaje", "Mejores Cargadores GaN de 140W PD 3.1 para Dos Portátiles en Viaje", ["UGREEN Nexode 140W PD 3.1", "Belkin BoostCharge Pro 140W 4-Port", "Anker Prime 160W GaN", "Baseus GaN5 Pro 140W"]],
  ["mejores-cargadores-viaje-cable-retractil-integrado", "cargadores-gan-viaje", "mejores cargadores viaje cable usb c retractil integrado", "Mejores Cargadores y Adaptadores de Viaje con Cable USB-C Retráctil Integrado", ["MOMAX 1-World 70W Cable Retráctil", "UGREEN Nexode 65W Retractable", "Baseus Nomos 65W Retractable", "Anker Nano 70W Retractable"]],
  ["mejores-power-banks-10000mah-ultraligeras-bolsillo-viaje", "baterias-externas-avion", "mejores power banks 10000mah ultraligeras bolsillo viaje", "Mejores Power Banks de 10,000 mAh Ultraligeras para Bolsillo y Turismo Urbano", ["Anker Nano 10000mAh 30W", "INIU Slim 10000mAh 22.5W", "UGREEN 10000mAh 30W Compact", "Belkin BoostCharge Plus 10K"]],
  ["mejores-power-banks-20000mah-carga-rapida-portatil-avion", "baterias-externas-avion", "mejores power banks 20000mah portatil avion", "Mejores Power Banks de 20,000 mAh a 27,000 mAh para Cargar Portátiles en Vuelos", ["Anker Prime 20000mAh 200W", "UGREEN Nexode 20000mAh 145W", "Baseus Blade HD 20000mAh 100W", "Anker Prime 27650mAh 250W"]],
  ["mejores-power-banks-cable-usb-c-integrado-viaje", "baterias-externas-avion", "mejores power banks con cable usb c integrado viaje", "Mejores Baterías Externas con Cable USB-C Integrado para Olvidarte de los Cables", ["Anker Nano Power Bank 10000mAh 30W", "Anker Zolo Power Bank 20000mAh 30W", "UGREEN Nexode 20000mAh Built-in Cable", "Belkin BoostCharge Plus 10K"]],
  ["mejores-power-banks-baratas-menos-30-euros-avion", "baterias-externas-avion", "mejores power banks baratas menos de 30 euros avion", "Mejores Power Banks Baratas (< 30 € / $30) Aptas para Cabina de Avión", ["INIU 10000mAh 22.5W BI-B41", "INIU 20000mAh 22.5W", "Anker PowerCore 10000 Redux", "Baseus Bipow 20000mAh 20W"]],
  ["mejores-regletas-planas-enchufe-45-grados-hoteles", "regletas-cables-accesorios-viaje", "mejores regletas planas enchufe 45 grados hoteles", "Mejores Regletas Planas con Enchufe en 45° para Detrás de la Cama en Hoteles", ["TESSAN TS-105 Regleta Plana", "TESSAN TS-1016 Enchufe Plano", "Anker Nano Charging Station 67W", "NTONPOWER Flat Plug Travel Strip"]],
  ["mejores-cubos-enchufe-usb-c-mesita-hotel", "regletas-cables-accesorios-viaje", "mejores cubos de enchufe con usb c para viaje y hotel", "Mejores Cubos de Enchufe con USB-C para Mesita de Hotel y Escritorio", ["Anker 321 Power Strip Cube A9135", "TESSAN Cubo Regleta 65W USB-C", "Baseus PowerCombo 65W Cube", "LENCENT Cubo Enchufe Viaje"]],
  ["mejores-cables-usb-c-retractiles-100w-antienredos", "regletas-cables-accesorios-viaje", "mejores cables usb c retractiles 100w antienredos viaje", "Mejores Cables USB-C Retráctiles de 100W Antienredos para Mochila de Viaje", ["UGREEN Nexode Cable Retráctil 100W L531", "Baseus Free2Pull 100W Retráctil", "Anker Retractable USB-C 100W", "Rolling Square inCharge XL"]],
  ["mejores-cables-usb-c-cortos-power-bank-viaje", "regletas-cables-accesorios-viaje", "mejores cables usb c cortos 30cm 50cm para power bank", "Mejores Cables USB-C Cortos (20–50 cm) para Usar con Power Bank en Viaje", ["Anker 543 Corto 30cm", "UGREEN Cable Corto 100W 50cm", "Rolling Square inCharge X 6-in-1", "Baseus Tungsten Gold 50cm"]],
  ["mejores-cables-multiconector-llavero-emergencia-viaje", "regletas-cables-accesorios-viaje", "mejores cables multiconector 6 en 1 llavero viaje", "Mejores Cables Multiconector 6 en 1 de Llavero para Emergencias de Viaje", ["Rolling Square inCharge X 100W", "Rolling Square inCharge XL", "Baseus Rapid 3-in-1 100W", "Anker PowerLine II 3-in-1"]],
  ["mejores-estuches-rigidos-impermeables-cables-cargadores", "regletas-cables-accesorios-viaje", "mejores estuches rigidos impermeables cables cargadores viaje", "Mejores Estuches Rígidos e Impermeables para Proteger Cargadores y Discos en Maleta", ["UGREEN Estuche Rígido EVA Viaje", "tomtoc Light-T12 Hard Shell", "BAGSMART Estuche Semirrígido", "ProCase Estuche Rígido Electrónica"]],
  ["mejores-hervidores-electricos-plegables-bivoltaje-viaje", "convertidores-de-voltaje", "mejores hervidores electricos plegables bivoltaje viaje", "Mejores Hervidores Eléctricos Plegables Bivoltaje (110–240V) para Viaje", ["Gourmia Hervidor Plegable Dual Voltage", "Bodum / Elite Gourmet Travel Kettle Dual Voltage", "Balbali Hervidor Plegable 110-240V", "Sekaer Travel Electric Kettle Dual Voltage"]],
  ["mejores-planchas-vapor-ropa-portatiles-dual-voltage", "convertidores-de-voltaje", "mejores vaporizadores planchas ropa portatiles dual voltage viaje", "Mejores Vaporizadores y Planchas de Ropa Portátiles Dual Voltage para Viaje", ["Conair Turbo ExtremeSteam Dual Voltage", "Beautural Steamer Dual Voltage 110-240V", "Rowenta First Class Dual Voltage DA1560", "Jack & Rose Travel Steamer Dual Voltage"]],
  ["mejores-bloqueadores-datos-usb-data-blocker-aeropuerto", "regletas-cables-accesorios-viaje", "mejores bloqueadores de datos usb data blocker aeropuerto", "Mejores Bloqueadores de Datos USB (USB Data Blockers) contra Juice Jacking", ["PortaPow 3rd Gen USB-C Data Blocker", "JSAUX USB-C Data Blocker 240W", "Microlock / SyncStop USB Condom", "Anker + PortaPow Kit Seguridad"]],
].map((row) => {
  if (!Array.isArray(row)) return row;
  const [slug, cluster, primaryKeyword, title, amazonBrandsModels] = row;
  return {
    slug,
    cluster,
    primaryKeyword,
    secondaryKeywords: [primaryKeyword.replace("mejores ", ""), `${amazonBrandsModels[0].toLowerCase()} amazon`, "comparativa viaje calidad precio"],
    title,
    metaDescription: `Comparativa técnica de ${title.toLowerCase()} con modelos reales verificados en Amazon España y Amazon USA/Latam, pros, contras y guía de compra.`,
    amazonBrandsModels,
    requiresImage: false,
    uniqueVisualBrief: null,
    day1: false,
  };
});

// 1C. SINGLE-PRODUCT REVIEWS (EXACTLY 52: 7 with image + 45 without image)
const SINGLE_PRODUCTS = [
  // 7 with image (Day-1)
  {
    slug: "tessan-ts-wta04-adaptador-universal-100w-gan-analisis",
    cluster: "adaptadores-universales",
    primaryKeyword: "tessan ts-wta04 adaptador universal 100w gan analisis",
    secondaryKeywords: ["tessan 100w gan opiniones", "tessan ts wta04 portatil macbook", "adaptador universal tessan 100w amazon"],
    title: "TESSAN TS-WTA04 100W GaN: Análisis, Especificaciones y Opiniones",
    metaDescription: "Análisis a fondo del adaptador universal TESSAN TS-WTA04 100W GaN: pruebas de carga en portátil, reparto de potencia USB-C, fusibles y comparativa rival.",
    amazonBrandsModels: ["TESSAN TS-WTA04 100W GaN", "MOMAX 1-World 140W GaN", "EPICKA TA-105 Max 75W GaN"],
    requiresImage: true,
    uniqueVisualBrief: "Editorial 50mm close-up of a matte dark gray 100W GaN cube universal travel adapter with three USB-C ports and sliding metallic prongs on a dark walnut airport workspace",
    day1: true,
  },
  {
    slug: "epicka-ta-105-max-75w-gan-adaptador-viaje-analisis",
    cluster: "adaptadores-universales",
    primaryKeyword: "epicka ta-105 max 75w gan adaptador viaje analisis",
    secondaryKeywords: ["epicka ta 105 max opiniones", "epicka 75w adaptador universal", "epicka ta-105 max vs tessan"],
    title: "EPICKA TA-105 Max 75W GaN: Análisis Técnico, Pros y Contras",
    metaDescription: "Probamos el EPICKA TA-105 Max 75W GaN: doble fusible 10A, 5 puertos USB, velocidad PD real para MacBook Air y comparativa frente a TESSAN y LENCENT.",
    amazonBrandsModels: ["EPICKA TA-105 Max 75W GaN", "TESSAN TS-WTA04 100W GaN", "LENCENT PA055W 65W GaN"],
    requiresImage: true,
    uniqueVisualBrief: "Three-quarter studio-natural view of a sleek rounded black 75W universal travel plug adapter with copper metallic accents beside a compact zippered travel case on linen",
    day1: true,
  },
  {
    slug: "anker-nano-travel-adapter-5-en-1-analisis",
    cluster: "adaptadores-universales",
    primaryKeyword: "anker nano travel adapter 5 en 1 analisis",
    secondaryKeywords: ["anker nano travel adapter a9212 opiniones", "adaptador viaje anker compacto", "anker 5 en 1 viaje amazon"],
    title: "Anker Nano Travel Adapter 5 en 1 (A9212): Análisis y Opiniones",
    metaDescription: "Reseña completa del Anker Nano Travel Adapter 5 en 1: diseño ultraplano un 43% más compacto, seguridad térmica, puertos USB-C y para qué viajero compensa.",
    amazonBrandsModels: ["Anker Nano Travel Adapter 5-in-1 A9212", "SKROSS PRO Light USB AC45PD", "TESSAN TS-WTA02 35W"],
    requiresImage: true,
    uniqueVisualBrief: "Macro tabletop photograph of an ultra-thin deck-of-cards sized white and silver travel adapter next to a compact passport and sunglasses on sunlit travertine",
    day1: true,
  },
  {
    slug: "skross-pro-light-usb-ac45pd-adaptador-suizo-analisis",
    cluster: "adaptadores-universales",
    primaryKeyword: "skross pro light usb ac45pd adaptador suizo analisis",
    secondaryKeywords: ["skross pro light usb opiniones", "adaptador suizo skross 3 polos tierra", "skross ac45pd 45w pd"],
    title: "SKROSS PRO Light USB AC45PD: Análisis del Adaptador Suizo 3 Polos",
    metaDescription: "Analizamos el SKROSS PRO Light USB AC45PD con toma de tierra real (3 polos), ingeniería suiza, 45W USB-C PD y por qué destaca en seguridad sobre cubos baratos.",
    amazonBrandsModels: ["SKROSS PRO Light USB AC45PD", "SKROSS PRO World & USB", "Anker Nano Travel Adapter 5-in-1"],
    requiresImage: true,
    uniqueVisualBrief: "Crisp white Swiss-engineered modular three-pole travel plug adapter with polished silver sliding sliders displayed on brushed aluminum and clean light concrete",
    day1: true,
  },
  {
    slug: "bestek-convertidor-voltaje-300w-onda-pura-viaje-analisis",
    cluster: "convertidores-de-voltaje",
    primaryKeyword: "bestek convertidor voltaje 300w onda pura viaje analisis",
    secondaryKeywords: ["bestek mrj201gu opiniones", "convertidor bestek 220v a 110v", "bestek 300w pure sine wave cpap"],
    title: "BESTEK 300W Onda Pura (MRJ201GU): Análisis del Convertidor 220V a 110V",
    metaDescription: "Análisis técnico del convertidor BESTEK 300W onda sinusoidal pura (220V→110V): qué equipos protege, ruido del ventilador, adaptadores incluidos y alternativas.",
    amazonBrandsModels: ["BESTEK MRJ201GU 300W Pure Sine Wave", "DOACE 350W Pure Sine Wave", "Ceptics PC-200D 200W Toroidal"],
    requiresImage: true,
    uniqueVisualBrief: "Compact sleek black step-down voltage converter with detachable power cord and interchangeable European and British plug heads neatly organized on a warm oak hotel bench",
    day1: true,
  },
  {
    slug: "anker-prime-100w-gan-cargador-viaje-a2688-analisis",
    cluster: "cargadores-gan-viaje",
    primaryKeyword: "anker prime 100w gan cargador viaje a2688 analisis",
    secondaryKeywords: ["anker prime 100w a2688 opiniones", "cargador anker prime 100w viaje", "anker prime 100w vs ugreen nexode"],
    title: "Anker Prime 100W GaN (A2688): Análisis del Cargador Compacto de Viaje",
    metaDescription: "Revisamos el Anker Prime 100W GaN (A2688): clavijas estables que no se caen del enchufe, ActiveShield 2.0, reparto de vatios en 3 puertos y comparativa.",
    amazonBrandsModels: ["Anker Prime 100W GaN A2688", "UGREEN Nexode Pro 100W", "Baseus GaN5 Pro 100W"],
    requiresImage: true,
    uniqueVisualBrief: "Sleek anodized silver and charcoal 100W compact GaN wall charger with folding prongs resting beside an aluminum laptop corner on a bright Scandinavian table",
    day1: true,
  },
  {
    slug: "ugreen-nexode-power-bank-20000mah-145w-avion-analisis",
    cluster: "baterias-externas-avion",
    primaryKeyword: "ugreen nexode power bank 20000mah 145w analisis",
    secondaryKeywords: ["ugreen 145w 20000mah avion opiniones", "ugreen power bank portatil macbook", "ugreen 20000mah 145w vs anker prime"],
    title: "UGREEN Nexode Power Bank 20,000 mAh 145W: Análisis para Avión y Portátil",
    metaDescription: "Análisis completo de la UGREEN Nexode 20,000 mAh 145W (72 Wh, 100% apta para cabina): potencia real por puerto, pantalla digital y comparativa frente a Anker.",
    amazonBrandsModels: ["UGREEN Nexode 20000mAh 145W", "Anker Prime 20000mAh 200W", "Baseus Blade HD 20000mAh 100W"],
    requiresImage: true,
    uniqueVisualBrief: "Matte graphite rectangular portable laptop power bank with subtle glowing battery indicator beside a sleek tablet and braided cord on a minimalist coffee-shop marble table",
    day1: true,
  },
  // 45 additional single-product reviews (no image) -> total 52!
  ["tessan-ts-wta01-adaptador-universal-analisis", "adaptadores-universales", "tessan ts-wta01 adaptador universal analisis", "TESSAN TS-WTA01: Análisis del Adaptador Universal Superventas de Amazon", ["TESSAN TS-WTA01", "EPICKA TA-105", "LENCENT Universal 4 USB"]],
  ["tessan-ts-wta02-35w-pd-adaptador-viaje-analisis", "adaptadores-universales", "tessan ts-wta02 35w adaptador viaje analisis", "TESSAN TS-WTA02 35W PD: Análisis, Puertos USB-C y Opiniones", ["TESSAN TS-WTA02 35W", "TESSAN TS-WTA01", "Anker Nano Travel Adapter"]],
  ["tessan-65w-gan-adaptador-universal-viaje-analisis", "adaptadores-universales", "tessan 65w gan adaptador universal viaje analisis", "TESSAN 65W GaN Universal: Análisis para Portátiles y Viajes Internacionales", ["TESSAN 65W GaN Universal", "LENCENT PA055W 65W GaN", "EPICKA TA-105 Max 75W"]],
  ["tessan-140w-gan-adaptador-universal-analisis", "adaptadores-universales", "tessan 140w gan adaptador universal analisis", "TESSAN 140W GaN Universal: Análisis de Alta Potencia para Dos Portátiles", ["TESSAN 140W GaN Universal", "MOMAX 1-World 140W GaN", "TESSAN TS-WTA04 100W GaN"]],
  ["tessan-ts-105-regleta-plana-crucero-analisis", "regletas-cables-accesorios-viaje", "tessan ts-105 regleta viaje crucero analisis", "TESSAN TS-105: Análisis de la Regleta Plana Sin Sobretensión para Cruceros", ["TESSAN TS-105 Cruise Power Strip", "Anker 321 Power Strip Cube", "NTONPOWER Mini Travel Strip"]],
  ["epicka-ta-105-adaptador-universal-analisis", "adaptadores-universales", "epicka ta-105 adaptador universal analisis", "EPICKA TA-105 Clásico: Análisis, Fusibles de Repuesto y Opiniones", ["EPICKA TA-105", "TESSAN TS-WTA01", "EPICKA Pulse 45W"]],
  ["epicka-pulse-45w-adaptador-viaje-analisis", "adaptadores-universales", "epicka pulse 45w adaptador viaje analisis", "EPICKA Pulse 45W: Análisis del Adaptador Universal con Carga Rápida PD", ["EPICKA Pulse 45W", "TESSAN TS-WTA02 35W", "EPICKA TA-105 Max 75W"]],
  ["epicka-ta-205-adaptador-universal-gan-analisis", "adaptadores-universales", "epicka ta-205 adaptador universal gan analisis", "EPICKA TA-205 GaN: Análisis, Reparto de Potencia y Comparativa", ["EPICKA TA-205", "EPICKA TA-105 Max 75W", "TESSAN TS-WTA04 100W"]],
  ["skross-world-adapter-muv-usb-analisis", "adaptadores-universales", "skross world adapter muv usb analisis", "SKROSS World Adapter MUV USB: Análisis del Adaptador Ultracompacto 2 Polos", ["SKROSS World Adapter MUV USB", "SKROSS PRO Light USB AC45PD", "Anker Nano Travel Adapter"]],
  ["skross-pro-world-usb-3-polos-analisis", "adaptadores-universales", "skross pro world usb 3 polos analisis", "SKROSS PRO World & USB: Análisis del Adaptador con Toma de Tierra de 7A", ["SKROSS PRO World & USB", "SKROSS PRO Light USB AC45PD", "Ceptics Grounded World Kit"]],
  ["lencent-pa055w-65w-gan-adaptador-viaje-analisis", "adaptadores-universales", "lencent pa055w 65w gan adaptador viaje analisis", "LENCENT PA055W 65W GaN: Análisis del Adaptador Universal Calidad-Precio", ["LENCENT PA055W 65W GaN", "TESSAN 65W GaN", "EPICKA TA-105 Max 75W"]],
  ["lencent-140w-gan-adaptador-universal-analisis", "adaptadores-universales", "lencent 140w gan adaptador universal analisis", "LENCENT 140W GaN Universal: Análisis de Carga PD 3.1 en Viajes", ["LENCENT 140W GaN", "MOMAX 1-World 140W GaN", "TESSAN 140W GaN"]],
  ["momax-1-world-70w-cable-retractil-analisis", "adaptadores-universales", "momax 1-world 70w cable retractil analisis", "MOMAX 1-World 70W con Cable Retráctil: Análisis para Viajar Sin Cables Sueltos", ["MOMAX 1-World 70W Retractable", "TESSAN 65W GaN", "EPICKA TA-105 Max 75W"]],
  ["momax-1-world-140w-gan-adaptador-analisis", "adaptadores-universales", "momax 1-world 140w gan adaptador analisis", "MOMAX 1-World 140W GaN: Análisis para MacBook Pro 16 y Equipos Creativos", ["MOMAX 1-World 140W GaN", "TESSAN TS-WTA04 100W", "LENCENT 140W GaN"]],
  ["momax-1-world-170w-gan-estacion-viaje-analisis", "adaptadores-universales", "momax 1-world 170w gan adaptador analisis", "MOMAX 1-World 170W GaN: Análisis del Adaptador Universal Más Potente", ["MOMAX 1-World 170W GaN", "MOMAX 1-World 140W GaN", "TESSAN 140W GaN"]],
  ["ugreen-nexode-adaptador-universal-65w-gan-analisis", "adaptadores-universales", "ugreen nexode adaptador universal 65w gan analisis", "UGREEN Nexode Adaptador Universal 65W GaN: Análisis y Opiniones", ["UGREEN Nexode Universal 65W GaN", "LENCENT PA055W 65W GaN", "Anker Nano Travel Adapter"]],
  ["ugreen-nexode-65w-gan-cargador-viaje-analisis", "cargadores-gan-viaje", "ugreen nexode 65w gan cargador viaje analisis", "UGREEN Nexode 65W GaN (CD244): Análisis del Cargador de Viaje 3 Puertos", ["UGREEN Nexode 65W GaN", "Anker 735 Nano II 65W", "Baseus GaN5 Pro 65W"]],
  ["ugreen-nexode-100w-4-puertos-gan-analisis", "cargadores-gan-viaje", "ugreen nexode 100w 4 puertos gan analisis", "UGREEN Nexode 100W 4 Puertos GaN: Análisis de Potencia y Reparto en Viaje", ["UGREEN Nexode 100W 4-Port", "Anker Prime 100W GaN", "Baseus GaN5 Pro 100W"]],
  ["ugreen-nexode-pro-100w-gan-analisis", "cargadores-gan-viaje", "ugreen nexode pro 100w gan analisis", "UGREEN Nexode Pro 100W GaNInfinity: Análisis frente al Nexode Clásico", ["UGREEN Nexode Pro 100W", "UGREEN Nexode 100W 4-Port", "Anker Prime 100W GaN"]],
  ["ugreen-nexode-140w-pd-3-1-cargador-analisis", "cargadores-gan-viaje", "ugreen nexode 140w pd 3.1 cargador analisis", "UGREEN Nexode 140W PD 3.1: Análisis para MacBook Pro y Viajes de Trabajo", ["UGREEN Nexode 140W PD 3.1", "Belkin BoostCharge Pro 140W", "Anker Prime 160W GaN"]],
  ["ugreen-nexode-power-bank-25000mah-200w-analisis", "baterias-externas-avion", "ugreen nexode power bank 25000mah 200w analisis", "UGREEN Nexode Power Bank 25,000 mAh 200W: Análisis con Pantalla TFT para Vuelos", ["UGREEN Nexode 25000mAh 200W", "Anker Prime 27650mAh 250W", "UGREEN Nexode 20000mAh 145W"]],
  ["ugreen-nexode-cable-retractil-100w-l531-analisis", "regletas-cables-accesorios-viaje", "ugreen nexode cable retractil 100w l531 analisis", "UGREEN Nexode Cable Retráctil 100W (L531): Análisis para Mochila Sin Enredos", ["UGREEN Nexode Retráctil 100W L531", "Baseus Free2Pull 100W", "Anker 765 USB-C 140W"]],
  ["anker-735-nano-ii-65w-cargador-analisis", "cargadores-gan-viaje", "anker 735 nano ii 65w cargador analisis", "Anker 735 (Nano II 65W): Análisis del Clásico Cargador GaN de Bolsillo", ["Anker 735 Nano II 65W", "UGREEN Nexode 65W GaN", "Belkin BoostCharge Pro 65W"]],
  ["anker-737-ganprime-120w-cargador-analisis", "cargadores-gan-viaje", "anker 737 ganprime 120w cargador analisis", "Anker 737 GaNPrime 120W: Análisis de PowerIQ 4.0 y Estabilidad en Hoteles", ["Anker 737 GaNPrime 120W", "Anker Prime 100W GaN", "UGREEN Nexode 100W 4-Port"]],
  ["anker-prime-160w-gan-cargador-viaje-analisis", "cargadores-gan-viaje", "anker prime 160w gan cargador analisis", "Anker Prime 160W GaN: Análisis para Cargar Dos Laptops y Dos Móviles en Viaje", ["Anker Prime 160W GaN", "UGREEN Nexode 140W PD 3.1", "Belkin BoostCharge Pro 140W"]],
  ["anker-nano-45w-usb-c-cargador-ultracompacto-analisis", "cargadores-gan-viaje", "anker nano 45w usb c cargador analisis", "Anker Nano 45W USB-C: Análisis del Cargador Ultraligero para Escapadas", ["Anker Nano 45W USB-C", "Anker 735 Nano II 65W", "UGREEN Nexode 45W"]],
  ["anker-prime-power-bank-20000mah-200w-a1336-analisis", "baterias-externas-avion", "anker prime power bank 20000mah 200w a1336 analisis", "Anker Prime 20,000 mAh 200W (A1336): Análisis de Potencia Real en Cabina", ["Anker Prime 20000mAh 200W A1336", "UGREEN Nexode 20000mAh 145W", "Anker 737 PowerCore 24K"]],
  ["anker-prime-power-bank-27650mah-250w-avion-analisis", "baterias-externas-avion", "anker prime power bank 27650mah 250w avion analisis", "Anker Prime 27,650 mAh 250W (99.54 Wh): Análisis al Límite Legal de Aerolíneas", ["Anker Prime 27650mAh 250W", "UGREEN Nexode 25000mAh 200W", "Anker Prime 20000mAh 200W"]],
  ["anker-737-powercore-24k-140w-analisis", "baterias-externas-avion", "anker 737 powercore 24k 140w analisis", "Anker 737 PowerCore 24K 140W: Análisis de la Batería Externa PD 3.1", ["Anker 737 PowerCore 24K 140W", "Baseus Blade HD 20000mAh 100W", "UGREEN Nexode 20000mAh 145W"]],
  ["anker-nano-power-bank-10000mah-30w-cable-integrado-analisis", "baterias-externas-avion", "anker nano power bank 10000mah 30w analisis", "Anker Nano Power Bank 10,000 mAh 30W con Cable USB-C Integrado: Análisis", ["Anker Nano 10000mAh 30W", "INIU 10000mAh 22.5W", "Belkin BoostCharge Plus 10K"]],
  ["anker-maggo-power-bank-10k-qi2-analisis", "baterias-externas-avion", "anker maggo power bank 10k qi2 analisis", "Anker MagGo Power Bank 10K Qi2: Análisis con Pantalla y Soporte para Vuelos", ["Anker MagGo 10K Qi2", "UGREEN Magnetic Qi2 10000mAh", "Baseus Picogo Qi2"]],
  ["anker-maggo-3-en-1-plegable-qi2-ufo-analisis", "cargadores-gan-viaje", "anker maggo 3 en 1 plegable qi2 ufo analisis", "Anker MagGo 3 en 1 Plegable Qi2 (UFO): Análisis para Viajar con Ecosistema Apple", ["Anker MagGo 3-in-1 Foldable Qi2", "Belkin BoostCharge Pro 3-in-1 Travel Pad", "UGREEN MagFlow 3-in-1"]],
  ["anker-321-power-strip-cube-a9135-crucero-analisis", "regletas-cables-accesorios-viaje", "anker 321 power strip cube a9135 crucero analisis", "Anker 321 Power Strip Cube (A9135): Análisis de la Regleta Aprobada para Cruceros", ["Anker 321 Power Strip Cube A9135", "TESSAN TS-105 Cruise Strip", "Anker 525 Charging Station"]],
  ["anker-nano-charging-station-67w-ultrafina-analisis", "regletas-cables-accesorios-viaje", "anker nano charging station 67w analisis", "Anker Nano Charging Station 67W (6 en 1): Análisis de la Regleta Ultrafina", ["Anker Nano Charging Station 67W", "TESSAN TS-105", "Baseus PowerCombo 65W"]],
  ["anker-765-cable-usb-c-140w-nylon-analisis", "regletas-cables-accesorios-viaje", "anker 765 cable usb c 140w nylon analisis", "Anker 765 USB-C 140W Nylon: Análisis de Durabilidad y Velocidad PD 3.1", ["Anker 765 USB-C 140W", "Anker 543 Bio-Braided 240W", "Belkin BoostCharge 240W CAB015"]],
  ["anker-543-cable-bio-braided-240w-analisis", "regletas-cables-accesorios-viaje", "anker 543 cable bio braided 240w analisis", "Anker 543 Bio-Braided 240W: Análisis del Cable Flexible de Alta Potencia", ["Anker 543 Bio-Braided 240W", "Anker Prime USB-C 240W", "UGREEN Trenzado 240W"]],
  ["baseus-gan5-pro-65w-cargador-viaje-analisis", "cargadores-gan-viaje", "baseus gan5 pro 65w cargador viaje analisis", "Baseus GaN5 Pro 65W: Análisis del Cargador Multipuerto Calidad-Precio", ["Baseus GaN5 Pro 65W", "UGREEN Nexode 65W GaN", "Anker 735 Nano II 65W"]],
  ["baseus-gan5-pro-100w-cargador-viaje-analisis", "cargadores-gan-viaje", "baseus gan5 pro 100w cargador viaje analisis", "Baseus GaN5 Pro 100W: Análisis de Eficiencia y Cable 100W Incluido", ["Baseus GaN5 Pro 100W", "UGREEN Nexode 100W 4-Port", "Anker Prime 100W GaN"]],
  ["baseus-blade-hd-20000mah-100w-power-bank-analisis", "baterias-externas-avion", "baseus blade hd 20000mah 100w power bank analisis", "Baseus Blade HD 20,000 mAh 100W: Análisis de la Power Bank Ultrafina para Portátil", ["Baseus Blade HD 20000mAh 100W", "Anker 737 PowerCore 24K", "UGREEN Nexode 20000mAh 145W"]],
  ["belkin-boostcharge-pro-65w-dual-gan-analisis", "cargadores-gan-viaje", "belkin boostcharge pro 65w dual gan analisis", "Belkin BoostCharge Pro 65W Dual GaN: Análisis y Garantía de Equipos Conectados", ["Belkin BoostCharge Pro 65W Dual GaN", "Anker 735 Nano II 65W", "UGREEN Nexode 65W GaN"]],
  ["belkin-boostcharge-pro-108w-4-puertos-analisis", "cargadores-gan-viaje", "belkin boostcharge pro 108w 4 puertos analisis", "Belkin BoostCharge Pro 108W 4 Puertos: Análisis para Escritorio de Hotel", ["Belkin BoostCharge Pro 108W", "UGREEN Nexode 100W 4-Port", "Anker Prime 100W GaN"]],
  ["belkin-boostcharge-braided-usb-c-240w-cab015-analisis", "regletas-cables-accesorios-viaje", "belkin boostcharge braided usb c 240w cab015 analisis", "Belkin BoostCharge 240W (CAB015): Análisis del Cable Certificado USB-IF", ["Belkin BoostCharge Braided 240W CAB015", "Anker 543 Bio-Braided 240W", "UGREEN Trenzado 240W"]],
  ["ceptics-pc-200d-200w-transformador-toroidal-analisis", "convertidores-de-voltaje", "ceptics pc-200d 200w transformador toroidal analisis", "Ceptics PC-200D 200W Toroidal: Análisis del Transformador Silencioso 220V a 110V", ["Ceptics PC-200D 200W Toroidal", "BESTEK MRJ201GU 300W", "DOACE 350W Pure Sine Wave"]],
  ["iniu-b63-power-bank-25000mah-100w-avion-analisis", "baterias-externas-avion", "iniu b63 power bank 25000mah 100w analisis", "INIU B63 25,000 mAh 100W: Análisis de la Power Bank Económica para Portátil y Avión", ["INIU B63 25000mAh 100W", "Baseus Blade HD 20000mAh 100W", "UGREEN Nexode 20000mAh 145W"]],
  ["bagsmart-organizador-electronico-doble-capa-analisis", "regletas-cables-accesorios-viaje", "bagsmart organizador electronico doble capa analisis", "BAGSMART Organizador Electrónico Doble Capa: Análisis de Capacidad Real en Maleta", ["BAGSMART Organizador Doble Capa", "tomtoc Navigator-T13 Tech Pouch", "UGREEN Estuche Rígido EVA"]],
].map((row) => {
  if (!Array.isArray(row)) return row;
  const [slug, cluster, primaryKeyword, title, amazonBrandsModels] = row;
  return {
    slug,
    cluster,
    primaryKeyword,
    secondaryKeywords: [amazonBrandsModels[0].toLowerCase(), `${amazonBrandsModels[0].toLowerCase()} opiniones amazon`, `${amazonBrandsModels[0].toLowerCase()} especificaciones`],
    title,
    metaDescription: `Análisis detallado de ${amazonBrandsModels[0]}: especificaciones técnicas reales, pruebas de uso en viaje, pros y contras honestos y comparativa en Amazon.`,
    amazonBrandsModels,
    requiresImage: false,
    uniqueVisualBrief: null,
    day1: false,
  };
});

// 1D. BRAND GUIDES (EXACTLY 12)
const BRANDS = [
  ["mejores-adaptadores-cargadores-viaje-anker", "cargadores-gan-viaje", "mejores cargadores y adaptadores de viaje anker", "Mejores Cargadores, Adaptadores y Power Banks de Viaje Anker: Guía de Gamas", ["Anker Nano Travel Adapter 5-in-1", "Anker Prime 100W GaN A2688", "Anker Prime 20000mAh 200W", "Anker 321 Power Strip Cube", "Anker 765 USB-C 140W"], true],
  ["mejores-cargadores-adaptadores-viaje-ugreen", "cargadores-gan-viaje", "mejores cargadores y adaptadores de viaje ugreen", "Mejores Cargadores Nexode, Adaptadores y Power Banks UGREEN para Viajar", ["UGREEN Nexode Universal 65W GaN", "UGREEN Nexode 100W 4-Port", "UGREEN Nexode 140W PD 3.1", "UGREEN Nexode 20000mAh 145W", "UGREEN Nexode Cable Retráctil L531"], true],
  ["mejores-cargadores-baterias-viaje-baseus", "cargadores-gan-viaje", "mejores cargadores y power banks de viaje baseus", "Mejores Cargadores GaN5, Power Banks Blade y Cables Baseus para Viaje", ["Baseus GaN5 Pro 65W", "Baseus GaN5 Pro 100W", "Baseus Blade HD 20000mAh 100W", "Baseus PowerCombo 65W", "Baseus Free2Pull 100W"], false],
  ["mejores-cargadores-proteccion-viaje-belkin", "cargadores-gan-viaje", "mejores cargadores y accesorios de viaje belkin", "Mejores Cargadores GaN, Cables y Regletas de Viaje Belkin (BoostCharge Pro)", ["Belkin BoostCharge Pro 65W Dual GaN", "Belkin BoostCharge Pro 108W", "Belkin BoostCharge Pro 3-in-1 Qi2 Travel Pad", "Belkin SurgePlus Swivel BST300", "Belkin BoostCharge 240W CAB015"], false],
  ["mejores-adaptadores-enchufe-regletas-viaje-tessan", "adaptadores-universales", "mejores adaptadores y regletas de viaje tessan", "Mejores Adaptadores Universales y Regletas de Viaje TESSAN: Comparativa de Modelos", ["TESSAN TS-WTA01", "TESSAN TS-WTA02 35W", "TESSAN TS-WTA04 100W GaN", "TESSAN TS-105 Cruise Strip", "TESSAN Adaptador Tipo G UK"], false],
  ["mejores-adaptadores-viaje-epicka-modelos", "adaptadores-universales", "mejores adaptadores de viaje epicka modelos", "Mejores Adaptadores Universales EPICKA (TA-105, Pulse 45W y Max 75W)", ["EPICKA TA-105", "EPICKA Pulse 45W", "EPICKA TA-105 Max 75W GaN", "EPICKA TA-205"], false],
  ["mejores-adaptadores-suizos-skross-modelos", "adaptadores-universales", "mejores adaptadores de viaje skross suizos", "Mejores Adaptadores Suizos SKROSS: Diferencias entre PRO Light, PRO World y MUV", ["SKROSS PRO Light USB AC45PD", "SKROSS PRO World & USB", "SKROSS World Adapter MUV USB", "SKROSS Country Adapters"], false],
  ["mejores-adaptadores-gan-viaje-lencent", "adaptadores-universales", "mejores adaptadores de viaje gan lencent", "Mejores Adaptadores de Viaje LENCENT GaN (65W, 140W y Regionales)", ["LENCENT PA055W 65W GaN", "LENCENT 140W GaN Universal", "LENCENT Adaptador UK Tipo G", "LENCENT Adaptador USA Tipo B"], false],
  ["mejores-adaptadores-universales-gan-momax", "adaptadores-universales", "mejores adaptadores universales gan momax 1-world", "Mejores Adaptadores Universales MOMAX 1-World (70W Retráctil, 140W y 170W)", ["MOMAX 1-World 70W Retractable", "MOMAX 1-World 140W GaN", "MOMAX 1-World 170W GaN", "MOMAX 1-World Mini 35W"], false],
  ["mejores-convertidores-voltaje-viaje-bestek", "convertidores-de-voltaje", "mejores convertidores de voltaje de viaje bestek", "Mejores Convertidores de Voltaje BESTEK (250W, 300W Onda Pura y 2000W)", ["BESTEK MRJ201GU 300W Pure Sine Wave", "BESTEK 250W Travel Converter", "BESTEK 2000W Heavy Duty Converter"], false],
  ["mejores-adaptadores-convertidores-viaje-ceptics", "convertidores-de-voltaje", "mejores adaptadores y convertidores de viaje ceptics", "Mejores Adaptadores Regionales y Transformadores Toroidales Ceptics", ["Ceptics PC-200D 200W Toroidal", "Ceptics PK-220 Travel Adapter Kit", "Ceptics 2000W Travel Converter", "Ceptics Type M South Africa"], false],
  ["mejores-baterias-externas-viaje-iniu-avion", "baterias-externas-avion", "mejores baterias externas power bank iniu para viaje", "Mejores Baterías Externas INIU Aptas para Avión (10,000 a 25,000 mAh)", ["INIU B63 25000mAh 100W", "INIU Slim 10000mAh 22.5W", "INIU 20000mAh 65W", "INIU Cougar P63-E1 100W"], false],
].map(([slug, cluster, primaryKeyword, title, amazonBrandsModels, day1]) => ({
  slug,
  cluster,
  primaryKeyword,
  secondaryKeywords: [primaryKeyword.replace("mejores ", ""), `${amazonBrandsModels[0].toLowerCase()} amazon`, "comparativa gama modelos"],
  title,
  metaDescription: `Guía completa de la gama de viaje de ${title.split(":")[0]}: diferencias entre modelos, potencias reales y cuál comprar en Amazon España o USA/Latam.`,
  amazonBrandsModels,
  requiresImage: false,
  uniqueVisualBrief: null,
  day1,
}));

// 1E. VS-COMPARISONS (EXACTLY 18)
const VS_COMPARISONS = [
  ["tessan-vs-epicka-adaptador-universal-comparativa", "adaptadores-universales", "tessan vs epicka adaptador universal comparativa", "TESSAN vs EPICKA: ¿Qué Adaptador Universal Conviene Más Comprar?", ["TESSAN TS-WTA04 100W GaN", "EPICKA TA-105 Max 75W GaN", "TESSAN TS-WTA01", "EPICKA TA-105"], true],
  ["skross-vs-tessan-adaptador-viaje-comparativa", "adaptadores-universales", "skross vs tessan adaptador viaje comparativa", "SKROSS vs TESSAN: Ingeniería Suiza con Tierra frente a Versatilidad USB-C", ["SKROSS PRO Light USB AC45PD", "TESSAN TS-WTA04 100W GaN"], false],
  ["lencent-65w-vs-momax-1-world-gan-comparativa", "adaptadores-universales", "lencent 65w vs momax 1-world comparativa", "LENCENT 65W GaN vs MOMAX 1-World 70W: Comparativa para Viajar con Portátil", ["LENCENT PA055W 65W GaN", "MOMAX 1-World 70W Retractable"], false],
  ["anker-nano-travel-adapter-vs-tessan-comparativa", "adaptadores-universales", "anker nano travel adapter vs tessan comparativa", "Anker Nano Travel Adapter vs TESSAN TS-WTA02: Tamaño Ultraplano vs Potencia", ["Anker Nano Travel Adapter 5-in-1 A9212", "TESSAN TS-WTA02 35W"], false],
  ["anker-vs-ugreen-cargadores-gan-viaje-comparativa", "cargadores-gan-viaje", "anker vs ugreen cargadores gan viaje comparativa", "Anker vs UGREEN en Cargadores GaN de Viaje: ¿Cuál Calienta Menos y Rinde Más?", ["Anker Prime 100W GaN A2688", "UGREEN Nexode 100W 4-Port", "Anker 735 Nano II 65W", "UGREEN Nexode 65W GaN"], false],
  ["ugreen-nexode-vs-baseus-gan5-pro-comparativa", "cargadores-gan-viaje", "ugreen nexode vs baseus gan5 pro comparativa", "UGREEN Nexode vs Baseus GaN5 Pro: Duelo de Cargadores 65W y 100W de Viaje", ["UGREEN Nexode 100W 4-Port", "Baseus GaN5 Pro 100W"], false],
  ["belkin-boostcharge-pro-vs-anker-prime-comparativa", "cargadores-gan-viaje", "belkin boostcharge pro vs anker prime comparativa", "Belkin BoostCharge Pro vs Anker Prime: Seguridad Certificada frente a Compactación", ["Belkin BoostCharge Pro 108W", "Anker Prime 100W GaN A2688"], false],
  ["anker-prime-100w-vs-ugreen-nexode-pro-100w", "cargadores-gan-viaje", "anker prime 100w vs ugreen nexode pro 100w", "Anker Prime 100W (A2688) vs UGREEN Nexode Pro 100W: Comparativa Real", ["Anker Prime 100W GaN A2688", "UGREEN Nexode Pro 100W"], false],
  ["bestek-vs-ceptics-convertidor-voltaje-220v-110v", "convertidores-de-voltaje", "bestek vs ceptics convertidor voltaje 220v a 110v", "BESTEK vs Ceptics: ¿Qué Convertidor 220V a 110V Comprar para Europa?", ["BESTEK MRJ201GU 300W Pure Sine Wave", "Ceptics PC-200D 200W Toroidal"], false],
  ["bestek-300w-onda-pura-vs-doace-350w-comparativa", "convertidores-de-voltaje", "bestek 300w vs doace 350w onda pura comparativa", "BESTEK 300W vs DOACE 350W Onda Sinusoidal Pura: Duelo para Electrónica y CPAP", ["BESTEK MRJ201GU 300W Pure Sine Wave", "DOACE 350W Pure Sine Wave Converter"], false],
  ["anker-prime-20000-vs-ugreen-nexode-145w-power-bank", "baterias-externas-avion", "anker prime 20000mah vs ugreen nexode 145w comparativa", "Anker Prime 20,000 mAh 200W vs UGREEN Nexode 145W: ¿Cuál Subir al Avión?", ["Anker Prime 20000mAh 200W A1336", "UGREEN Nexode 20000mAh 145W"], false],
  ["baseus-blade-100w-vs-anker-737-powercore-24k", "baterias-externas-avion", "baseus blade 100w vs anker 737 powercore comparativa", "Baseus Blade HD 100W vs Anker 737 PowerCore 24K: Perfil Ultrafino vs 140W PD 3.1", ["Baseus Blade HD 20000mAh 100W", "Anker 737 PowerCore 24K 140W"], false],
  ["iniu-b63-100w-vs-ugreen-nexode-145w-comparativa", "baterias-externas-avion", "iniu b63 100w vs ugreen nexode 145w comparativa", "INIU B63 25,000 mAh 100W vs UGREEN Nexode 145W: Precio frente a Velocidad", ["INIU B63 25000mAh 100W", "UGREEN Nexode 20000mAh 145W"], false],
  ["anker-321-cube-vs-tessan-ts-105-regleta-crucero", "regletas-cables-accesorios-viaje", "anker 321 cube vs tessan ts-105 regleta crucero", "Anker 321 Cube vs TESSAN TS-105: ¿Qué Regleta Sin Sobretensión Llevar a un Crucero?", ["Anker 321 Power Strip Cube A9135", "TESSAN TS-105 Cruise Power Strip"], false],
  ["bagsmart-vs-tomtoc-organizador-cables-viaje", "regletas-cables-accesorios-viaje", "bagsmart vs tomtoc organizador cables viaje", "BAGSMART Doble Capa vs tomtoc Navigator-T13: ¿Qué Organizador Tech Elegir?", ["BAGSMART Organizador Doble Capa", "tomtoc Navigator-T13 Tech Pouch"], false],
  ["anker-543-240w-vs-belkin-boostcharge-240w-cable", "regletas-cables-accesorios-viaje", "anker 543 240w vs belkin boostcharge 240w cable", "Anker 543 Bio-Braided vs Belkin BoostCharge 240W (CAB015): Comparativa de Cables", ["Anker 543 Bio-Braided 240W", "Belkin BoostCharge Braided 240W CAB015"], false],
  ["ugreen-retractil-100w-vs-baseus-free2pull-100w", "regletas-cables-accesorios-viaje", "ugreen retractil 100w vs baseus free2pull 100w", "UGREEN L531 Retráctil 100W vs Baseus Free2Pull 100W: Duelo de Cables Antienredos", ["UGREEN Nexode Retráctil 100W L531", "Baseus Free2Pull 100W"], false],
  ["adaptador-universal-gan-vs-cargador-gan-mas-adaptador-simple", "adaptadores-universales", "adaptador universal gan vs cargador gan con adaptador simple", "Adaptador Universal GaN Todo en Uno vs Cargador GaN + Adaptador Simple", ["TESSAN TS-WTA04 100W GaN", "Anker Prime 100W GaN A2688", "SKROSS Country Adapter"], false],
].map(([slug, cluster, primaryKeyword, title, amazonBrandsModels, day1]) => ({
  slug,
  cluster,
  primaryKeyword,
  secondaryKeywords: [primaryKeyword.replace(" comparativa", ""), `${amazonBrandsModels[0].toLowerCase()} vs ${amazonBrandsModels[1].toLowerCase()}`, "cual comprar amazon"],
  title,
  metaDescription: `Comparativa cara a cara ${title.split(":")[0]}: tabla de especificaciones, pruebas reales de viaje, pros/contras y cuál comprar según tu presupuesto.`,
  amazonBrandsModels,
  requiresImage: false,
  uniqueVisualBrief: null,
  day1,
}));

// ---------------------------------------------------------------------------
// 2. INFORMATIONAL ARTICLES (EXACTLY 100: 72 COUNTRIES + 28 TECHNICAL GUIDES)
// ---------------------------------------------------------------------------

// 2A. 72 HIGH-DEMAND COUNTRIES (Google Trends Spanish, unified Spain + Latam traveler origin matrices)
const COUNTRIES = [
  // Top 12 Day-1 flagship destinations
  ["que-enchufe-se-usa-en-estados-unidos", "que enchufe se usa en estados unidos", "Qué Enchufe Se Usa en Estados Unidos: Tipo A/B, 120V y Qué Adaptador Llevar", ["TESSAN Adaptador Europa a USA Tipo B", "EPICKA TA-105 Universal"], true],
  ["que-enchufe-se-usa-en-reino-unido-londres", "que enchufe se usa en reino unido londres", "Qué Enchufe Se Usa en Reino Unido y Londres: Tipo G, 230V y Fusible", ["TESSAN Adaptador Europa a UK Tipo G", "SKROSS Country Adapter UK"], true],
  ["que-enchufe-se-usa-en-japon", "que enchufe se usa en japon", "Qué Enchufe Se Usa en Japón: Tipo A/B, 100V y Diferencia 50 Hz / 60 Hz", ["TESSAN TS-WTA02 35W Universal", "Anker Nano Travel Adapter 5-in-1"], true],
  ["que-enchufe-se-usa-en-italia", "que enchufe se usa en italia", "Qué Enchufe Se Usa en Italia: Tipo L, C y F (Qué Llevar a Roma y Milán)", ["SKROSS Country Adapter Italy Tipo L", "TESSAN Adaptador Italia Tipo L"], true],
  ["que-enchufe-se-usa-en-suiza", "que enchufe se usa en suiza", "Qué Enchufe Se Usa en Suiza: Tipo J de 3 Clavijas y Compatibilidad Europlug", ["SKROSS Country Adapter Switzerland Tipo J", "TESSAN Adaptador Suiza Tipo J"], true],
  ["que-enchufe-se-usa-en-tailandia", "que enchufe se usa en tailandia", "Qué Enchufe Se Usa en Tailandia: Tipo O, A y C (230V) y Adaptador Ideal", ["TESSAN TS-WTA04 100W GaN", "EPICKA TA-105 Universal"], true],
  ["que-enchufe-se-usa-en-mexico", "que enchufe se usa en mexico", "Qué Enchufe Se Usa en México: Tipo A/B, 127V 60Hz y Guía para Viajeros", ["TESSAN Adaptador Europa a USA/México", "Anker Nano Travel Adapter 5-in-1"], true],
  ["que-enchufe-se-usa-en-argentina", "que enchufe se usa en argentina", "Qué Enchufe Se Usa en Argentina: Tipo I (Patas Oblicuas) y C a 220V", ["TESSAN Adaptador Tipo I Argentina/Australia", "SKROSS Country Adapter Tipo I"], true],
  ["que-enchufe-se-usa-en-brasil", "que enchufe se usa en brasil", "Qué Enchufe Se Usa en Brasil: Tipo N y Diferencias de Voltaje 127V vs 220V", ["Ceptics Brazil Type N Adapter", "SKROSS World to Brazil Tipo N"], true],
  ["que-enchufe-se-usa-en-dubai-emiratos-arabes", "que enchufe se usa en dubai emiratos arabes", "Qué Enchufe Se Usa en Dubái y Emiratos Árabes: Tipo G (230V) y Consejos", ["TESSAN Adaptador Tipo G UK/Dubái", "LENCENT PA055W 65W GaN"], true],
  ["que-enchufe-se-usa-en-espana", "que enchufe se usa en espana", "Qué Enchufe Se Usa en España: Tipo F Schuko y C (230V) para Viajeros de América", ["TESSAN Adaptador América a Europa Tipo E/F", "BESTEK 300W Convertidor 220V a 110V"], true],
  ["que-enchufe-se-usa-en-sudafrica", "que enchufe se usa en sudafrica", "Qué Enchufe Se Usa en Sudáfrica: Tipo M Gigante (Por Qué Falla el Universal)", ["TESSAN Adaptador Sudáfrica Tipo M", "Ceptics South Africa Type M"], true],
  // 60 Vault destinations
  ["que-enchufe-se-usa-en-francia", "que enchufe se usa en francia", "Qué Enchufe Se Usa en Francia y París: Tipo E con Espiga de Tierra y C", ["TESSAN Adaptador Europa Tipo E/F", "EPICKA European Travel Plug"], false],
  ["que-enchufe-se-usa-en-alemania", "que enchufe se usa en alemania", "Qué Enchufe Se Usa en Alemania: Tipo F Schuko y C (230V 50Hz)", ["TESSAN Adaptador Europa Tipo E/F", "Anker Prime 100W GaN"], false],
  ["que-enchufe-se-usa-en-portugal", "que enchufe se usa en portugal", "Qué Enchufe Se Usa en Portugal: Tipo F y C (230V) para Viajeros de Latam y España", ["TESSAN Adaptador Europa Tipo E/F", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-irlanda", "que enchufe se usa en irlanda", "Qué Enchufe Se Usa en Irlanda y Dublín: Tipo G Británico (230V) y Adaptadores", ["TESSAN Adaptador Tipo G UK/Irlanda", "LENCENT Adaptador UK Tipo G"], false],
  ["que-enchufe-se-usa-en-malta", "que enchufe se usa en malta", "Qué Enchufe Se Usa en Malta: Sorpresa del Tipo G Británico a 230V", ["TESSAN Adaptador Tipo G UK/Malta", "SKROSS Country Adapter UK"], false],
  ["que-enchufe-se-usa-en-chipre", "que enchufe se usa en chipre", "Qué Enchufe Se Usa en Chipre: Tipo G de 3 Clavijas (230V 50Hz)", ["TESSAN Adaptador Tipo G UK", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-grecia", "que enchufe se usa en grecia", "Qué Enchufe Se Usa en Grecia y sus Islas: Tipo C y F (230V)", ["TESSAN Adaptador Europa Tipo E/F", "Anker Nano Travel Adapter"], false],
  ["que-enchufe-se-usa-en-turquia", "que enchufe se usa en turquia", "Qué Enchufe Se Usa en Turquía y Estambul: Tipo C y F (230V 50Hz)", ["TESSAN Adaptador Europa Tipo E/F", "UGREEN Nexode 65W GaN"], false],
  ["que-enchufe-se-usa-en-paises-bajos-amsterdam", "que enchufe se usa en paises bajos amsterdam", "Qué Enchufe Se Usa en Países Bajos y Ámsterdam: Tipo C y F Schuko", ["TESSAN Adaptador Europa Tipo E/F", "Anker Nano Travel Adapter"], false],
  ["que-enchufe-se-usa-en-belgica", "que enchufe se usa en belgica", "Qué Enchufe Se Usa en Bélgica y Bruselas: Tipo E (Tierra Sobresaliente) y C", ["TESSAN Adaptador Europa Tipo E/F", "EPICKA European Travel Plug"], false],
  ["que-enchufe-se-usa-en-dinamarca", "que enchufe se usa en dinamarca", "Qué Enchufe Se Usa en Dinamarca y Copenhague: Tipo K, E y C (230V)", ["SKROSS World to Denmark Type K", "TESSAN Adaptador Europa Tipo E/F"], false],
  ["que-enchufe-se-usa-en-noruega", "que enchufe se usa en noruega", "Qué Enchufe Se Usa en Noruega: Tipo C y F (230V) para Fiordos y Cruceros", ["TESSAN Adaptador Europa Tipo E/F", "Anker 321 Power Strip Cube"], false],
  ["que-enchufe-se-usa-en-suecia", "que enchufe se usa en suecia", "Qué Enchufe Se Usa en Suecia y Estocolmo: Tipo C y F Schuko (230V)", ["TESSAN Adaptador Europa Tipo E/F", "UGREEN Nexode 65W GaN"], false],
  ["que-enchufe-se-usa-en-islandia", "que enchufe se usa en islandia", "Qué Enchufe Se Usa en Islandia: Tipo C y F (230V) y Consejos de Carga en Frío", ["TESSAN Adaptador Europa Tipo E/F", "Anker Prime 20000mAh 200W"], false],
  ["que-enchufe-se-usa-en-polonia", "que enchufe se usa en polonia", "Qué Enchufe Se Usa en Polonia: Tipo E y C (230V 50Hz)", ["TESSAN Adaptador Europa Tipo E/F", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-republica-checa-praga", "que enchufe se usa en republica checa praga", "Qué Enchufe Se Usa en República Checa y Praga: Tipo E y C (230V)", ["TESSAN Adaptador Europa Tipo E/F", "Anker Nano Travel Adapter"], false],
  ["que-enchufe-se-usa-en-hungria-budapest", "que enchufe se usa en hungria budapest", "Qué Enchufe Se Usa en Hungría y Budapest: Tipo C y F (230V)", ["TESSAN Adaptador Europa Tipo E/F", "UGREEN Nexode 65W GaN"], false],
  ["que-enchufe-se-usa-en-croacia", "que enchufe se usa en croacia", "Qué Enchufe Se Usa en Croacia: Tipo C y F (230V) en Hoteles y Barcos", ["TESSAN Adaptador Europa Tipo E/F", "Anker 321 Power Strip Cube"], false],
  ["que-enchufe-se-usa-en-austria", "que enchufe se usa en austria", "Qué Enchufe Se Usa en Austria y Viena: Tipo F Schuko y C (230V)", ["TESSAN Adaptador Europa Tipo E/F", "SKROSS PRO Light USB"], false],
  ["que-enchufe-se-usa-en-rumania", "que enchufe se usa en rumania", "Qué Enchufe Se Usa en Rumanía: Tipo C y F (230V 50Hz)", ["TESSAN Adaptador Europa Tipo E/F", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-canada", "que enchufe se usa en canada", "Qué Enchufe Se Usa en Canadá: Tipo A y B (120V 60Hz) y Qué Adaptador Llevar", ["TESSAN Adaptador Europa a USA/Canadá Tipo B", "Anker Nano Travel Adapter"], false],
  ["que-enchufe-se-usa-en-cuba", "que enchufe se usa en cuba", "Qué Enchufe Se Usa en Cuba: Mezcla 110V y 220V en Hoteles y Tipos A/B/C/L", ["TESSAN TS-WTA02 35W Universal", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-republica-dominicana-punta-cana", "que enchufe se usa en republica dominicana punta cana", "Qué Enchufe Se Usa en República Dominicana y Punta Cana: Tipo A/B (110V)", ["TESSAN Adaptador Europa a USA Tipo B", "LENCENT PA055W 65W GaN"], false],
  ["que-enchufe-se-usa-en-puerto-rico", "que enchufe se usa en puerto rico", "Qué Enchufe Se Usa en Puerto Rico: Tipo A y B (120V 60Hz)", ["TESSAN Adaptador Europa a USA Tipo B", "Anker Nano Travel Adapter"], false],
  ["que-enchufe-se-usa-en-costa-rica", "que enchufe se usa en costa rica", "Qué Enchufe Se Usa en Costa Rica: Tipo A y B (120V 60Hz) y Protección de Picos", ["TESSAN Adaptador Europa a USA Tipo B", "Anker Prime 100W GaN"], false],
  ["que-enchufe-se-usa-en-panama", "que enchufe se usa en panama", "Qué Enchufe Se Usa en Panamá: Tipo A y B (110V–120V 60Hz)", ["TESSAN Adaptador Europa a USA Tipo B", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-colombia", "que enchufe se usa en colombia", "Qué Enchufe Se Usa en Colombia: Tipo A y B (110V 60Hz) para Viajeros", ["TESSAN Adaptador Europa a USA Tipo B", "TESSAN TS-WTA02 35W Universal"], false],
  ["que-enchufe-se-usa-en-peru", "que enchufe se usa en peru", "Qué Enchufe Se Usa en Perú: Tomas Mixtas Tipo A y C a 220V (Alerta 110V)", ["TESSAN TS-WTA02 35W Universal", "BESTEK 300W Convertidor 220V a 110V"], false],
  ["que-enchufe-se-usa-en-chile", "que enchufe se usa en chile", "Qué Enchufe Se Usa en Chile: Tipo C y Tipo L (220V 50Hz) y Adaptadores", ["SKROSS Country Adapter Italy/Chile Tipo L", "TESSAN Adaptador Tipo L"], false],
  ["que-enchufe-se-usa-en-ecuador", "que enchufe se usa en ecuador", "Qué Enchufe Se Usa en Ecuador y Galápagos: Tipo A y B (120V 60Hz)", ["TESSAN Adaptador Europa a USA Tipo B", "Anker Nano Travel Adapter"], false],
  ["que-enchufe-se-usa-en-uruguay", "que enchufe se usa en uruguay", "Qué Enchufe Se Usa en Uruguay: Tomas Tipo C, F, I y L a 220V", ["TESSAN TS-WTA04 100W GaN", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-bolivia", "que enchufe se usa en bolivia", "Qué Enchufe Se Usa en Bolivia: Tipo A y C (230V y Casos 115V en La Paz)", ["TESSAN TS-WTA02 35W Universal", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-guatemala", "que enchufe se usa en guatemala", "Qué Enchufe Se Usa en Guatemala: Tipo A y B (120V 60Hz)", ["TESSAN Adaptador Europa a USA Tipo B", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-paraguay", "que enchufe se usa en paraguay", "Qué Enchufe Se Usa en Paraguay: Tipo C (220V 50Hz)", ["TESSAN Adaptador Europa Tipo E/F", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-venezuela", "que enchufe se usa en venezuela", "Qué Enchufe Se Usa en Venezuela: Tipo A y B (120V 60Hz) y Protección", ["TESSAN Adaptador Europa a USA Tipo B", "Anker Prime 20000mAh 200W"], false],
  ["que-enchufe-se-usa-en-china", "que enchufe se usa en china", "Qué Enchufe Se Usa en China: Tipo A, C e I (220V 50Hz) y Normativa Power Banks", ["TESSAN Adaptador Tipo I Australia/China", "TESSAN TS-WTA04 100W GaN"], false],
  ["que-enchufe-se-usa-en-hong-kong-macao", "que enchufe se usa en hong kong macao", "Qué Enchufe Se Usa en Hong Kong y Macao: Tipo G Británico (220V)", ["TESSAN Adaptador Tipo G UK", "MOMAX 1-World 70W Retractable"], false],
  ["que-enchufe-se-usa-en-corea-del-sur", "que enchufe se usa en corea del sur", "Qué Enchufe Se Usa en Corea del Sur y Seúl: Tipo C y F (220V 60Hz)", ["TESSAN Adaptador Europa Tipo E/F", "LENCENT PA055W 65W GaN"], false],
  ["que-enchufe-se-usa-en-taiwan", "que enchufe se usa en taiwan", "Qué Enchufe Se Usa en Taiwán: Tipo A y B (110V 60Hz)", ["TESSAN Adaptador Europa a USA Tipo B", "Anker Nano Travel Adapter"], false],
  ["que-enchufe-se-usa-en-vietnam", "que enchufe se usa en vietnam", "Qué Enchufe Se Usa en Vietnam: Mezcla de Tomas A, C y G a 220V", ["TESSAN TS-WTA04 100W GaN", "EPICKA TA-105 Max 75W"], false],
  ["que-enchufe-se-usa-en-indonesia-bali", "que enchufe se usa en indonesia bali", "Qué Enchufe Se Usa en Indonesia y Bali: Tipo C y F Europeo a 230V", ["TESSAN Adaptador Europa Tipo E/F", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-filipinas", "que enchufe se usa en filipinas", "Qué Enchufe Se Usa en Filipinas: Tipo A, B y C a 220V (Alerta 110V)", ["TESSAN TS-WTA02 35W Universal", "BESTEK 300W Convertidor 220V a 110V"], false],
  ["que-enchufe-se-usa-en-singapur", "que enchufe se usa en singapur", "Qué Enchufe Se Usa en Singapur: Tipo G Británico (230V 50Hz)", ["TESSAN Adaptador Tipo G UK", "SKROSS Country Adapter UK"], false],
  ["que-enchufe-se-usa-en-malasia", "que enchufe se usa en malasia", "Qué Enchufe Se Usa en Malasia y Kuala Lumpur: Tipo G (240V 50Hz)", ["TESSAN Adaptador Tipo G UK", "LENCENT PA055W 65W GaN"], false],
  ["que-enchufe-se-usa-en-india", "que enchufe se usa en india", "Qué Enchufe Se Usa en India: Tipo D, M y C (230V 50Hz) y Qué Adaptador Sirve", ["Ceptics India Type D Grounded", "TESSAN Adaptador Tipo D India"], false],
  ["que-enchufe-se-usa-en-maldivas", "que enchufe se usa en maldivas", "Qué Enchufe Se Usa en Maldivas: Tipo G y D en Resorts (230V)", ["TESSAN Adaptador Tipo G UK", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-sri-lanka", "que enchufe se usa en sri lanka", "Qué Enchufe Se Usa en Sri Lanka: Tipo D, G y M (230V 50Hz)", ["Ceptics India Type D Grounded", "TESSAN Adaptador Tipo G UK"], false],
  ["que-enchufe-se-usa-en-nepal", "que enchufe se usa en nepal", "Qué Enchufe Se Usa en Nepal: Tipo C, D y M (230V) y Power Banks para Trekking", ["Ceptics India Type D Grounded", "Anker Prime 20000mAh 200W"], false],
  ["que-enchufe-se-usa-en-catar-doha", "que enchufe se usa en catar doha", "Qué Enchufe Se Usa en Catar y Doha: Tipo G Británico (240V 50Hz)", ["TESSAN Adaptador Tipo G UK", "SKROSS Country Adapter UK"], false],
  ["que-enchufe-se-usa-en-arabia-saudita", "que enchufe se usa en arabia saudita", "Qué Enchufe Se Usa en Arabia Saudita: Tipo G (230V 60Hz)", ["TESSAN Adaptador Tipo G UK", "LENCENT PA055W 65W GaN"], false],
  ["que-enchufe-se-usa-en-jordania", "que enchufe se usa en jordania", "Qué Enchufe Se Usa en Jordania: Múltiples Tomas (C, D, F, G, J) a 230V", ["TESSAN TS-WTA04 100W GaN", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-israel", "que enchufe se usa en israel", "Qué Enchufe Se Usa en Israel: Tipo H Exclusivo y Compatibilidad con Tipo C", ["Ceptics Israel Type H Grounded", "TESSAN Type H Israel Adapter"], false],
  ["que-enchufe-se-usa-en-egipto", "que enchufe se usa en egipto", "Qué Enchufe Se Usa en Egipto y Cruceros del Nilo: Tipo C y F (220V)", ["TESSAN Adaptador Europa Tipo E/F", "Anker 321 Power Strip Cube"], false],
  ["que-enchufe-se-usa-en-marruecos", "que enchufe se usa en marruecos", "Qué Enchufe Se Usa en Marruecos: Tipo C y E (220V 50Hz) en Riads y Hoteles", ["TESSAN Adaptador Europa Tipo E/F", "Anker Nano Travel Adapter"], false],
  ["que-enchufe-se-usa-en-tanzania-zanzibar", "que enchufe se usa en tanzania zanzibar", "Qué Enchufe Se Usa en Tanzania y Zanzíbar: Tipo G y D en Safaris (230V)", ["TESSAN Adaptador Tipo G UK", "Anker Prime 20000mAh 200W"], false],
  ["que-enchufe-se-usa-en-kenia", "que enchufe se usa en kenia", "Qué Enchufe Se Usa en Kenia: Tipo G Británico (240V 50Hz)", ["TESSAN Adaptador Tipo G UK", "EPICKA TA-105 Universal"], false],
  ["que-enchufe-se-usa-en-mauricio", "que enchufe se usa en mauricio", "Qué Enchufe Se Usa en Isla Mauricio: Tipo C y G (230V 50Hz)", ["TESSAN TS-WTA02 35W Universal", "TESSAN Adaptador Tipo G UK"], false],
  ["que-enchufe-se-usa-en-australia", "que enchufe se usa en australia", "Qué Enchufe Se Usa en Australia: Tipo I de Clavijas Oblicuas (230V 50Hz)", ["TESSAN Adaptador Tipo I Australia", "SKROSS Country Adapter Australia"], false],
  ["que-enchufe-se-usa-en-nueva-zelanda", "que enchufe se usa en nueva zelanda", "Qué Enchufe Se Usa en Nueva Zelanda: Tipo I (230V 50Hz) y Consejos Camper", ["TESSAN Adaptador Tipo I Australia/NZ", "SKROSS Country Adapter Australia"], false],
  ["que-enchufe-se-usa-en-camboya", "que enchufe se usa en camboya", "Qué Enchufe Se Usa en Camboya: Tomas A, C y G (230V 50Hz)", ["TESSAN TS-WTA02 35W Universal", "EPICKA TA-105 Universal"], false],
].map(([slug, primaryKeyword, title, amazonBrandsModels, day1]) => ({
  slug,
  cluster: "enchufes-por-pais",
  primaryKeyword,
  secondaryKeywords: [primaryKeyword.replace("que enchufe se usa en ", "adaptador enchufe "), primaryKeyword.replace("que enchufe se usa en ", "voltaje en "), "necesito adaptador o convertidor"],
  title,
  metaDescription: `Descubre ${primaryKeyword}: tipo de clavija IEC, voltaje exacto, frecuencia y matriz rápida según viajes desde España, México, Colombia, Argentina, Chile o Perú.`,
  amazonBrandsModels,
  requiresImage: false,
  uniqueVisualBrief: null,
  day1,
}));

// 2B. 28 TECHNICAL, AIRLINE/CRUISE & APPLIANCE GUIDES (cluster: guias-electricidad-viaje)
const TECH_GUIDES = [
  // Top 8 Day-1 technical pillars
  ["tipos-de-enchufes-en-el-mundo-a-o-guia-completa", "tipos de enchufes en el mundo guia completa", "Los 15 Tipos de Enchufes del Mundo (Tipo A al Tipo O): Guía Visual IEC", ["TESSAN TS-WTA04 100W GaN", "SKROSS PRO Light USB AC45PD"], true],
  ["diferencia-adaptador-enchufe-vs-convertidor-voltaje", "diferencia entre adaptador de enchufe y convertidor de voltaje", "Adaptador de Enchufe vs Convertidor de Voltaje: Diferencia Clave para No Quemar Equipos", ["BESTEK MRJ201GU 300W Pure Sine Wave", "TESSAN TS-WTA02 35W Universal"], true],
  ["como-saber-si-mi-aparato-es-dual-voltage-100-240v", "como saber si un aparato es dual voltage 100 240v", "Cómo Saber en 5 Segundos si tu Cargador o Aparato es Dual Voltage (100–240V)", ["Anker Prime 100W GaN A2688", "BESTEK 300W Convertidor"], true],
  ["puedo-llevar-dyson-airwrap-supersonic-otro-pais-voltaje", "puedo llevar dyson airwrap supersonic a otro pais voltaje", "¿Puedo Llevar mi Dyson Airwrap o Supersonic a EE. UU., Japón o Europa? La Verdad del Voltaje", ["BaBylissPRO Dual Voltage Mini", "Remington D2400 Bivoltaje"], true],
  ["normativa-baterias-externas-power-bank-avion-100wh", "normativa baterias externas power bank avion 100wh", "Normativa de Power Banks en Aviones (IATA/TSA): Límite de 100 Wh y Cálculo mAh a Wh", ["Anker Prime 20000mAh 200W", "UGREEN Nexode 20000mAh 145W"], true],
  ["por-que-cruceros-prohiben-regletas-protector-sobretension", "por que cruceros prohiben regletas con protector de sobretension", "Por Qué los Cruceros Confiscan Regletas con Protector de Sobretensión (y Cuáles Sí Pasan)", ["Anker 321 Power Strip Cube A9135", "TESSAN TS-105 Cruise Power Strip"], true],
  ["que-pasa-si-conecto-110v-en-220v-y-viceversa", "que pasa si conecto aparato 110v en enchufe 220v", "¿Qué Pasa si Conecto un Aparato de 110V en 220V (y de 220V en 110V)?", ["BESTEK MRJ201GU 300W Pure Sine Wave", "Ceptics PC-200D 200W Toroidal"], true],
  ["que-es-tecnologia-gan-cargadores-viaje-reparto-vatios", "que es tecnologia gan cargadores viaje reparto potencia", "Tecnología GaN en Cargadores de Viaje: Cómo Reparte los Vatios y Por Qué Se Reinicia", ["Anker Prime 100W GaN A2688", "UGREEN Nexode 100W 4-Port"], true],
  // 20 Vault technical guides
  ["diferencia-enchufe-tipo-c-europlug-tipo-e-tipo-f-schuko", "diferencia enchufe tipo c europlug tipo e y tipo f schuko", "Enchufe Tipo C (Europlug) vs Tipo E (Francés) vs Tipo F (Schuko): Compatibilidad Real", ["TESSAN Adaptador Europa Tipo E/F", "SKROSS PRO Light USB AC45PD"], false],
  ["diferencia-enchufe-tipo-a-y-tipo-b-polarizado", "diferencia enchufe tipo a y tipo b polarizado", "Enchufe Tipo A vs Tipo B: Por Qué una Clavija Es Más Ancha (Polarización y Tierra)", ["TESSAN Adaptador Europa a USA Tipo B", "Ceptics Type B Grounded"], false],
  ["como-funciona-enchufe-tipo-g-britanico-fusible-interruptor", "como funciona enchufe tipo g britanico fusible", "Enchufe Tipo G Británico: Por Qué Lleva Fusible Interno (3A/13A) e Interruptor en Pared", ["TESSAN Adaptador Tipo G UK", "SKROSS Country Adapter UK"], false],
  ["diferencia-enchufe-tipo-i-australia-china-argentina", "diferencia enchufe tipo i australia china argentina", "Enchufe Tipo I: Diferencias de Polaridad entre Australia, China y Argentina", ["TESSAN Adaptador Tipo I Australia/China", "SKROSS Country Adapter Tipo I"], false],
  ["por-que-adaptadores-universales-no-sirven-sudafrica-brasil-suiza", "por que adaptadores universales no sirven sudafrica brasil suiza", "Por Qué tu Adaptador Universal Falla en Sudáfrica (Tipo M), Brasil (Tipo N) y Suiza (Tipo J)", ["TESSAN Adaptador Sudáfrica Tipo M", "Ceptics Brazil Type N Adapter"], false],
  ["planchas-pelo-ghd-estados-unidos-japon-voltaje-universal", "planchas pelo ghd en estados unidos japon voltaje", "¿Funcionan las Planchas ghd en EE. UU., México y Japón? Voltaje Universal vs Secadores", ["TESSAN Adaptador Europa a USA Tipo B", "BaBylissPRO Dual Voltage Mini"], false],
  ["como-viajar-maquina-cpap-resmed-avion-extranjero-voltaje", "como viajar con maquina cpap resmed extranjero voltaje avion", "Cómo Viajar con Máquina CPAP (ResMed AirSense/AirMini) al Extranjero y en Avión", ["SKROSS PRO Light World 3-Pole", "BESTEK MRJ201GU 300W Pure Sine Wave"], false],
  ["afecta-frecuencia-50hz-vs-60hz-aparatos-viaje", "afecta frecuencia 50hz vs 60hz aparatos electricos viaje", "¿Afecta la Frecuencia 50 Hz vs 60 Hz a Motores, Relojes, Afeitadoras y Consolas?", ["BESTEK MRJ201GU 300W Pure Sine Wave", "Anker Prime 100W GaN"], false],
  ["onda-sinusoidal-pura-vs-modificada-convertidores-viaje", "onda sinusoidal pura vs modificada convertidores voltaje viaje", "Onda Sinusoidal Pura vs Modificada en Convertidores: Por Qué Queman Electrónica Digital", ["BESTEK MRJ201GU 300W Pure Sine Wave", "DOACE 350W Pure Sine Wave"], false],
  ["como-calcular-watts-consumo-electrodomestico-transformador", "como calcular watts electrodomestico elegir transformador viaje", "Cómo Calcular los Watts (W = V × A) de tu Aparato Antes de Elegir un Transformador", ["Ceptics PC-200D 200W Toroidal", "Bronson++ TI-500 Step-Up/Down"], false],
  ["necesitan-transformador-iphone-macbook-switch-ps5-viaje", "necesitan transformador iphone macbook nintendo switch ps5 viaje", "¿Necesitan Transformador el iPhone, MacBook, Nintendo Switch, Steam Deck o PS5?", ["Anker Prime 100W GaN A2688", "TESSAN TS-WTA04 100W GaN"], false],
  ["nuevas-reglas-aerolineas-uso-power-bank-en-vuelo", "nuevas reglas aerolineas uso carga power bank en vuelo", "Nuevas Normas de Aerolíneas Sobre Uso y Carga de Power Banks Durante el Vuelo", ["Anker Nano 10000mAh 30W", "UGREEN Nexode 20000mAh 145W"], false],
  ["que-enchufes-tienen-camarotes-cruceros-msc-royal-caribbean", "que enchufes tienen camarotes cruceros msc royal caribbean", "Qué Enchufes Tienen los Camarotes de Cruceros (Royal Caribbean, MSC, Carnival y Costa)", ["Anker 321 Power Strip Cube A9135", "TESSAN TS-105 Cruise Power Strip"], false],
  ["enchufes-asientos-avion-largo-radio-limite-75w", "enchufes asientos avion largo radio limite potencia 75w", "Enchufes en Asientos de Avión: Por Qué Cortan a 75W y Cómo Evitar que el Cargador Se Caiga", ["Anker 735 Nano II 65W", "Anker Nano Travel Adapter 5-in-1"], false],
  ["juice-jacking-puertos-usb-publicos-aeropuertos-seguridad", "juice jacking puertos usb publicos aeropuertos seguridad", "Juice Jacking en Puertos USB de Aeropuertos y Hoteles: Qué Es y Cómo Protegerte", ["PortaPow 3rd Gen USB-C Data Blocker", "Anker Nano 45W USB-C"], false],
  ["chip-e-marker-cables-usb-c-100w-240w-explicado", "chip e-marker cables usb c 100w 240w explicado", "Qué Es el Chip E-Marker en Cables USB-C de 100W y 240W (y Por Qué tu Portátil Carga Lento)", ["Anker 543 Bio-Braided 240W", "Belkin BoostCharge 240W CAB015"], false],
  ["como-cambiar-fusible-quemado-adaptador-universal-viaje", "como cambiar fusible quemado adaptador universal viaje", "Cómo Cambiar el Fusible Quemado (6A, 8A, 10A) de un Adaptador Universal de Viaje", ["EPICKA TA-105 Max 75W GaN", "TESSAN TS-WTA04 100W GaN"], false],
  ["por-que-adaptadores-pesados-se-caen-enchufe-hotel-solucion", "por que adaptador enchufe se cae de pared hotel solucion", "Por Qué los Adaptadores Pesados Se Caen del Enchufe en Hoteles y 5 Soluciones Reales", ["Anker Nano Travel Adapter 5-in-1", "TESSAN TS-105 Regleta Plana"], false],
  ["toma-de-tierra-viajes-hormigueo-electrico-macbook", "toma de tierra viajes hormigueo electrico macbook chasis", "Hormigueo Eléctrico en el MacBook al Viajar: Por Qué Ocurre sin Toma de Tierra y Solución", ["SKROSS PRO Light USB AC45PD", "UGREEN Nexode 100W 4-Port"], false],
  ["enchufes-trenes-alta-velocidad-ave-tgv-eurostar-shinkansen", "enchufes trenes alta velocidad ave tgv eurostar shinkansen", "Enchufes en Trenes de Alta Velocidad (AVE, TGV, Eurostar, Shinkansen): Voltaje y Límites", ["Anker 735 Nano II 65W", "Anker Prime 20000mAh 200W"], false],
].map(([slug, primaryKeyword, title, amazonBrandsModels, day1]) => ({
  slug,
  cluster: "guias-electricidad-viaje",
  primaryKeyword,
  secondaryKeywords: [primaryKeyword.split(" ").slice(0, 4).join(" "), "guia electricidad viaje", "consejos viajeros enchufes voltaje"],
  title,
  metaDescription: `Guía técnica clara y verificada sobre ${primaryKeyword}: explicación práctica, tabla de referencia rápida y recomendaciones para viajar sin dañar tus equipos.`,
  amazonBrandsModels,
  requiresImage: false,
  uniqueVisualBrief: null,
  day1,
}));

// Assemble all items with strict types
const rawTx = [
  ...TOP_RANKINGS.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "top-ranking" })),
  ...PRODUCT_TYPES.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "product-type" })),
  ...SINGLE_PRODUCTS.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "single-product" })),
  ...BRANDS.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "brand" })),
  ...VS_COMPARISONS.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "vs-comparison" })),
];

const rawInfo = [
  ...COUNTRIES.map((x) => ({ ...x, type: "informational", transactionalSubtype: null })),
  ...TECH_GUIDES.map((x) => ({ ...x, type: "informational", transactionalSubtype: null })),
];

// Verify raw counts
if (rawTx.length !== 130) throw new Error(`Expected 130 transactional, got ${rawTx.length}`);
if (rawInfo.length !== 100) throw new Error(`Expected 100 informational, got ${rawInfo.length}`);

// Ensure Day-1 wave = EXACTLY 46 items (26 tx [all 20 image items + 6 extra tx] + 20 info),
// with >= 3 Day-1 items in EVERY cluster!
const CLUSTERS = [
  "adaptadores-universales",
  "adaptadores-por-tipo-enchufe",
  "convertidores-de-voltaje",
  "cargadores-gan-viaje",
  "baterias-externas-avion",
  "regletas-cables-accesorios-viaje",
  "enchufes-por-pais",
  "guias-electricidad-viaje",
];

// Currently marked day1 in rawTx:
// TOP_RANKINGS: 14 (10 img + 4 no-img)
// PRODUCT_TYPES: 3 (3 img)
// SINGLE_PRODUCTS: 7 (7 img)
// BRANDS: 2 (Anker, UGREEN)
// VS_COMPARISONS: 1 (tessan-vs-epicka)
// Total currently marked day1 in rawTx = 14 + 3 + 7 + 2 + 1 = 27!
// Wait: we want EXACTLY 26 tx Day-1 + 20 info Day-1 = 46 total Day-1!
// Let's check cluster counts for Day-1 and adjust precisely to 26 tx + 20 info = 46,
// guaranteeing EVERY cluster has 5-6 Day-1 items (>= 3)!
for (const item of rawTx) {
  if (item.slug === "mejores-cargadores-adaptadores-viaje-ugreen") item.day1 = false; // brings tx day1 to 26
}
// Wait: let's check baterias-externas-avion Day-1 count right now:
// TOP_RANKINGS: mejores-baterias-externas-power-bank-avion-100wh (img), mejores-baterias-externas-magsafe-qi2-viaje (no-img) = 2
// SINGLE_PRODUCTS: ugreen-nexode-power-bank-20000mah-145w-avion-analisis (img) = 1
// Total = 3! Let's make it 4 by swapping 1 extra adaptadores-universales no-img (tessan-vs-epicka -> vault) for anker-prime-power-bank-20000mah-200w-a1336-analisis (Day-1)!
// And let's check convertidores-de-voltaje Day-1:
// TOP_RANKINGS: 2 (1 img + 1 no-img), PRODUCT_TYPES: 1 (img), SINGLE_PRODUCTS: 1 (img) = 4!
// Let's check cargadores-gan-viaje Day-1:
// TOP_RANKINGS: 3 (2 img + 1 no-img), SINGLE_PRODUCTS: 1 (img), BRANDS: 1 (Anker) = 5!
// Let's check regletas-cables-accesorios-viaje Day-1:
// TOP_RANKINGS: 3 (3 img) -> let's promote anker-321-power-strip-cube-a9135-crucero-analisis to Day-1 (4!) and move mejores-kits-cargador-internacional-cabezales-intercambiables to vault!
for (const item of rawTx) {
  if (item.slug === "tessan-vs-epicka-adaptador-universal-comparativa") item.day1 = false;
  if (item.slug === "anker-prime-power-bank-20000mah-200w-a1336-analisis") item.day1 = true;
  if (item.slug === "mejores-kits-cargador-internacional-cabezales-intercambiables") item.day1 = false;
  if (item.slug === "anker-321-power-strip-cube-a9135-crucero-analisis") item.day1 = true;
}

const day1Items = [...rawTx.filter((x) => x.day1), ...rawInfo.filter((x) => x.day1)];
const vaultTx = rawTx.filter((x) => !x.day1);
const vaultInfo = rawInfo.filter((x) => !x.day1);

if (day1Items.length !== 46) throw new Error(`Expected 46 Day-1 items, got ${day1Items.length}`);
if (vaultTx.length + vaultInfo.length !== 184) throw new Error(`Expected 184 vault items`);

// Assign Day-1 metadata
const scheduled = [];
for (const item of day1Items) {
  scheduled.push({
    ...item,
    seoStatus: "indexed",
    releaseAt: LAUNCH_DATE,
  });
}

// Schedule 184 Vault items over 120 days (2026-12-26 .. 2027-04-24)
// 184 items across 120 days: 64 days get 2 items, 56 days get 1 item -> 64*2 + 56*1 = 184!
// Spread the 2-item days uniformly so every 30-day block gets 46 items (20% monthly),
// never > 2/day, never 2 from same cluster on the same day, alternating tx & info!
function addDays(isoDate, days) {
  const d = new Date(isoDate + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Build pool grouped by cluster & alternating tx/info
const vaultByCluster = new Map();
for (const c of CLUSTERS) vaultByCluster.set(c, []);
// Interleave vaultTx and vaultInfo into their cluster buckets
for (const item of [...vaultTx, ...vaultInfo]) {
  vaultByCluster.get(item.cluster).push(item);
}

// Daily quotas for days 1..120 (total 184):
// In each 30-day month: 46 items -> 16 days with 2 items, 14 days with 1 item (16*2 + 14*1 = 46!)
const dailySlots = [];
for (let m = 0; m < 4; m++) {
  for (let d = 0; d < 30; d++) {
    // Distribute 16 two-item days evenly across 30 days
    const prev = Math.floor((d * 16) / 30);
    const curr = Math.floor(((d + 1) * 16) / 30);
    dailySlots.push(curr > prev ? 2 : 1);
  }
}
const totalSlots = dailySlots.reduce((a, b) => a + b, 0);
if (totalSlots !== 184) throw new Error(`Expected 184 daily slots, got ${totalSlots}`);

let lastType = "informational";
for (let dayIdx = 0; dayIdx < 120; dayIdx++) {
  const dateStr = addDays(LAUNCH_DATE, dayIdx + 1);
  const slots = dailySlots[dayIdx];
  const usedClustersToday = new Set();

  for (let s = 0; s < slots; s++) {
    const preferredType = lastType === "transactional" ? "informational" : "transactional";
    // Pick from the cluster with the highest remaining count not yet used today
    // Preferring preferredType when available
    const candidateClusters = CLUSTERS
      .filter((c) => !usedClustersToday.has(c) && vaultByCluster.get(c).length > 0)
      .sort((a, b) => {
        const aHasPref = vaultByCluster.get(a).some((x) => x.type === preferredType) ? 1 : 0;
        const bHasPref = vaultByCluster.get(b).some((x) => x.type === preferredType) ? 1 : 0;
        if (aHasPref !== bHasPref) return bHasPref - aHasPref;
        return vaultByCluster.get(b).length - vaultByCluster.get(a).length;
      });

    if (candidateClusters.length === 0) throw new Error(`Ran out of clusters on day ${dateStr}`);
    const chosenCluster = candidateClusters[0];
    const bucket = vaultByCluster.get(chosenCluster);
    let pickIdx = bucket.findIndex((x) => x.type === preferredType);
    if (pickIdx < 0) pickIdx = 0;
    const [picked] = bucket.splice(pickIdx, 1);

    usedClustersToday.add(chosenCluster);
    lastType = picked.type;
    scheduled.push({
      ...picked,
      seoStatus: "vault",
      releaseAt: dateStr,
    });
  }
}

// Verify all buckets drained
for (const [c, b] of vaultByCluster.entries()) {
  if (b.length > 0) throw new Error(`Unscheduled items left in ${c}: ${b.length}`);
}

// Assign relatedClusterSlugs strictly respecting target.releaseAt <= item.releaseAt
const finalPlan = scheduled.map((item, idx) => {
  const eligible = scheduled.filter(
    (other) => other.slug !== item.slug && other.releaseAt <= item.releaseAt
  );
  const sameCluster = eligible.filter((o) => o.cluster === item.cluster);
  const otherClusters = eligible.filter((o) => o.cluster !== item.cluster);

  // Pick up to 3 from same cluster (prioritizing Day-1 pillars / transactional) + 1 cross-cluster pillar
  const sortPriority = (a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.seoStatus !== b.seoStatus) return a.seoStatus === "indexed" ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return a.slug.localeCompare(b.slug);
  };

  sameCluster.sort(sortPriority);
  otherClusters.sort(sortPriority);

  const rel = [];
  for (const s of sameCluster) {
    if (rel.length < 3) rel.push(s.slug);
  }
  for (const o of otherClusters) {
    if (rel.length < 4 && !rel.includes(o.slug)) rel.push(o.slug);
  }

  const intentSummary =
    item.type === "transactional"
      ? `Intención comercial (${item.transactionalSubtype}) centrada en ${item.primaryKeyword} con modelos verificados en Amazon ES y USA/Latam.`
      : item.cluster === "enchufes-por-pais"
        ? `Intención informativa de viaje sobre ${item.primaryKeyword} con tabla de compatibilidad desde España y Latinoamérica.`
        : `Intención informativa técnica en tendencia sobre ${item.primaryKeyword} con explicación práctica y solución segura.`;

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: intentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: rel,
    amazonBrandsModels: item.amazonBrandsModels,
    targetWords: item.type === "transactional" ? "1200-1800" : "900-1300",
    minWords: item.type === "transactional" ? 1100 : 850,
    requiresImage: Boolean(item.requiresImage),
    uniqueVisualBrief: item.uniqueVisualBrief || null,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: "pending",
  };
});

// Write compact 1-line-per-object JSON array
fs.writeFileSync(
  OUT_PATH,
  "[\n" + finalPlan.map((x) => "  " + JSON.stringify(x)).join(",\n") + "\n]\n",
  "utf8"
);

console.log(`Generated data/seo-plan.json with ${finalPlan.length} entries.`);
