export type PlugCode =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I"
  | "J"
  | "K"
  | "L"
  | "M"
  | "N"
  | "O";

export interface PlugStandardMeta {
  code: PlugCode;
  name: string;
  pins: string;
  grounded: boolean;
  maxAmps: string;
  regions: string;
  note: string;
}

export const PLUG_STANDARDS: Record<PlugCode, PlugStandardMeta> = {
  A: {
    code: "A",
    name: "Tipo A (NEMA 1-15)",
    pins: "2 clavijas planas paralelas",
    grounded: false,
    maxAmps: "15 A",
    regions: "EE. UU., Canadá, México, Japón, Colombia, Perú",
    note: "En América una clavija suele ser más ancha (polarizada); en Japón ambas son iguales.",
  },
  B: {
    code: "B",
    name: "Tipo B (NEMA 5-15)",
    pins: "2 planas + 1 redonda de tierra",
    grounded: true,
    maxAmps: "15 A",
    regions: "EE. UU., Canadá, México, Centroamérica, Japón",
    note: "Las tomas Tipo B admiten enchufes Tipo A sin tierra, pero no a la inversa.",
  },
  C: {
    code: "C",
    name: "Tipo C (Europlug CEE 7/16)",
    pins: "2 clavijas redondas de 4.0 mm",
    grounded: false,
    maxAmps: "2.5 A",
    regions: "Toda Europa continental, Sudamérica y Asia",
    note: "Es la clavija más compatible del mundo: encaja directamente en tomas C, E, F, J, K, L, N y O.",
  },
  D: {
    code: "D",
    name: "Tipo D (BS 546 5A)",
    pins: "3 clavijas redondas en triángulo",
    grounded: true,
    maxAmps: "5 A",
    regions: "India, Nepal, Sri Lanka, Bangladés",
    note: "Clavija superior de tierra más gruesa; no entra en adaptadores universales básicos sin pin redondo grueso.",
  },
  E: {
    code: "E",
    name: "Tipo E (Francés CEE 7/5)",
    pins: "2 redondas (4.8 mm) + orificio para espiga de tierra",
    grounded: true,
    maxAmps: "16 A",
    regions: "Francia, Bélgica, Polonia, Chequia, Marruecos",
    note: "Compatible con clavijas híbridas CEE 7/7 (la mayoría de portátiles españoles/alemanes) y Tipo C.",
  },
  F: {
    code: "F",
    name: "Tipo F (Schuko CEE 7/4)",
    pins: "2 redondas (4.8 mm) + pinzas laterales de tierra",
    grounded: true,
    maxAmps: "16 A",
    regions: "España, Alemania, Portugal, Italia, Países Bajos, Corea del Sur, Indonesia",
    note: "Estándar principal europeo. Compatible con Tipo C y con enchufes híbridos E/F (CEE 7/7).",
  },
  G: {
    code: "G",
    name: "Tipo G (Británico BS 1363)",
    pins: "3 clavijas rectangulares en triángulo",
    grounded: true,
    maxAmps: "13 A (con fusible)",
    regions: "Reino Unido, Irlanda, Malta, Chipre, Dubái, Singapur, Malasia, Hong Kong, Kenia",
    note: "Lleva fusible interno (3A/13A) y obturadores que solo abren al insertar la clavija superior de tierra.",
  },
  H: {
    code: "H",
    name: "Tipo H (SI 32)",
    pins: "3 clavijas en Y (redondas en modelos modernos)",
    grounded: true,
    maxAmps: "16 A",
    regions: "Israel y Palestina",
    note: "Las tomas modernas aceptan clavijas Tipo C (2 pines), pero los equipos con tierra requieren adaptador Tipo H.",
  },
  I: {
    code: "I",
    name: "Tipo I (AS/NZS 3112)",
    pins: "2 planas oblicuas en V (+ tierra vertical)",
    grounded: true,
    maxAmps: "10 A / 15 A",
    regions: "Australia, Nueva Zelanda, China, Argentina, Uruguay",
    note: "Ojo: en Argentina la fase y el neutro están invertidos respecto a Australia/China (sin problema en cargadores USB-C).",
  },
  J: {
    code: "J",
    name: "Tipo J (SEV 1011)",
    pins: "3 clavijas redondas con pin central desplazado",
    grounded: true,
    maxAmps: "10 A",
    regions: "Suiza, Liechtenstein, Ruanda",
    note: "Las tomas suizas hundidas aceptan Tipo C (2 clavijas finas), pero NO encajan los enchufes gruesos Schuko Tipo F.",
  },
  K: {
    code: "K",
    name: "Tipo K (DS 60884-2-D1)",
    pins: "2 redondas + tierra semicircular inferior",
    grounded: true,
    maxAmps: "16 A",
    regions: "Dinamarca, Groenlandia",
    note: "Acepta clavijas Tipo C y F (aunque sin conexión a tierra en Schuko antiguo).",
  },
  L: {
    code: "L",
    name: "Tipo L (CEI 23-50)",
    pins: "3 clavijas redondas en línea recta",
    grounded: true,
    maxAmps: "10 A / 16 A",
    regions: "Italia, Chile, Uruguay, Libia",
    note: "En Italia y Chile las tomas modernas aceptan Tipo C, pero los enchufes gruesos Schuko F a menudo requieren adaptador.",
  },
  M: {
    code: "M",
    name: "Tipo M (BS 546 15A)",
    pins: "3 clavijas redondas muy gruesas en triángulo",
    grounded: true,
    maxAmps: "15 A",
    regions: "Sudáfrica, Namibia, Botsuana, India (alta potencia)",
    note: "¡Alerta! Casi ningún adaptador universal estándar incluye clavijas Tipo M: compra uno específico para Sudáfrica.",
  },
  N: {
    code: "N",
    name: "Tipo N (IEC 60906-1 / NBR 14136)",
    pins: "3 clavijas redondas en hexágono hundido",
    grounded: true,
    maxAmps: "10 A / 20 A",
    regions: "Brasil y Sudáfrica (instalaciones nuevas)",
    note: "Las tomas brasileñas de 10A aceptan Tipo C, pero los enchufes gruesos Schuko F no encajan en el hueco hexagonal.",
  },
  O: {
    code: "O",
    name: "Tipo O (TIS 166-2549)",
    pins: "3 clavijas redondas (2 fase + tierra desplazada)",
    grounded: true,
    maxAmps: "16 A",
    regions: "Tailandia (estándar oficial)",
    note: "En Tailandia las tomas híbridas suelen aceptar Tipo A, B y C, por lo que un universal moderno funciona sin problemas.",
  },
};

export interface CountryPowerInfo {
  code: string;
  name: string;
  region: "Europa" | "América" | "Asia" | "Medio Oriente" | "África" | "Oceanía";
  plugs: PlugCode[];
  voltage: number;
  voltageNote?: string;
  frequency: "50 Hz" | "60 Hz" | "50/60 Hz";
  articleSlug?: string;
  tip?: string;
}

type RawCountry = [
  string, // code
  string, // name
  CountryPowerInfo["region"],
  PlugCode[],
  number, // voltage
  CountryPowerInfo["frequency"],
  string?, // articleSlug
  string?, // voltageNote / tip
];

// Complete 195+ countries & travel territories dataset (IEC World Plugs)
const RAW_COUNTRIES: RawCountry[] = [
  // Popular Hispanic Origin & Top Destinations first
  ["ES", "España", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-espana", "Estándar europeo Schuko (Tipo F) y Europlug (Tipo C)."],
  ["US", "Estados Unidos", "América", ["A", "B"], 120, "60 Hz", "que-enchufe-se-usa-en-estados-unidos", "Red de 120V. Los secadores o planchas europeas de 230V pierden casi toda la potencia si no son Dual Voltage."],
  ["MX", "México", "América", ["A", "B"], 127, "60 Hz", "que-enchufe-se-usa-en-mexico", "127V y 60 Hz, físicamente idéntico a Estados Unidos y Canadá."],
  ["GB", "Reino Unido (Londres / Escocia)", "Europa", ["G"], 230, "50 Hz", "que-enchufe-se-usa-en-reino-unido-londres", "Enchufe Tipo G obligatorio con fusible integrado e interruptor de pared."],
  ["JP", "Japón", "Asia", ["A", "B"], 100, "50/60 Hz", "que-enchufe-se-usa-en-japon", "Voltaje más bajo del mundo (100V). 50 Hz en Tokio/Este y 60 Hz en Osaka/Kioto/Oeste."],
  ["IT", "Italia", "Europa", ["C", "F", "L"], 230, "50 Hz", "que-enchufe-se-usa-en-italia", "Conviven tomas Tipo L de 3 pines en línea (10A/16A) con tomas Schuko F en hoteles modernos."],
  ["CH", "Suiza", "Europa", ["C", "J"], 230, "50 Hz", "que-enchufe-se-usa-en-suiza", "Los enchufes planos Tipo C entran, pero el Schuko grueso (Tipo F) NO encaja en las tomas hundidas Tipo J."],
  ["AR", "Argentina", "América", ["C", "I"], 220, "50 Hz", "que-enchufe-se-usa-en-argentina", "Estándar oficial Tipo I (patas oblicuas) con polaridad invertida respecto a Australia."],
  ["CO", "Colombia", "América", ["A", "B"], 110, "60 Hz", "que-enchufe-se-usa-en-colombia", "110V 60Hz con clavijas planas americanas."],
  ["PE", "Perú", "América", ["A", "B", "C"], 220, "60 Hz", "que-enchufe-se-usa-en-peru", "Atención viajeros de América 110V: Perú usa clavijas planas Tipo A pero a 220V."],
  ["CL", "Chile", "América", ["C", "L"], 220, "50 Hz", "que-enchufe-se-usa-en-chile", "Estándar Tipo L (igual que Italia) y Tipo C a 220V."],
  ["BR", "Brasil", "América", ["C", "N"], 127, "60 Hz", "que-enchufe-se-usa-en-brasil", "Voltaje dual por región: 127V en Río/São Paulo y 220V en Brasilia/Nordeste. Enchufe Tipo N."],
  ["TH", "Tailandia", "Asia", ["A", "B", "C", "O"], 230, "50 Hz", "que-enchufe-se-usa-en-tailandia", "Tomas híbridas compatibles con Tipo A, B y C además del estándar oficial Tipo O."],
  ["AE", "Emiratos Árabes Unidos (Dubái)", "Medio Oriente", ["G"], 230, "50 Hz", "que-enchufe-se-usa-en-dubai-emiratos-arabes", "Estándar británico Tipo G a 230V."],
  ["ZA", "Sudáfrica", "África", ["C", "M", "N"], 230, "50 Hz", "que-enchufe-se-usa-en-sudafrica", "Alerta crítica: el enchufe Tipo M tiene 3 pines enormes y NO viene en casi ningún adaptador universal."],
  ["FR", "Francia", "Europa", ["C", "E"], 230, "50 Hz", "que-enchufe-se-usa-en-francia", "Tipo E con espiga de tierra sobresaliente; compatible con enchufes europeos híbridos CEE 7/7."],
  ["DE", "Alemania", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-alemania"],
  ["PT", "Portugal", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-portugal"],
  ["IE", "Irlanda", "Europa", ["G"], 230, "50 Hz", "que-enchufe-se-usa-en-irlanda"],
  ["MT", "Malta", "Europa", ["G"], 230, "50 Hz", "que-enchufe-se-usa-en-malta", "A pesar de ser UE y eurozona, Malta usa enchufe británico Tipo G."],
  ["CY", "Chipre", "Europa", ["G"], 230, "50 Hz", "que-enchufe-se-usa-en-chipre", "Estándar británico Tipo G."],
  ["GR", "Grecia", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-grecia"],
  ["TR", "Turquía", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-turquia"],
  ["NL", "Países Bajos (Ámsterdam)", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-paises-bajos-amsterdam"],
  ["BE", "Bélgica", "Europa", ["C", "E"], 230, "50 Hz", "que-enchufe-se-usa-en-belgica"],
  ["DK", "Dinamarca", "Europa", ["C", "E", "F", "K"], 230, "50 Hz", "que-enchufe-se-usa-en-dinamarca"],
  ["NO", "Noruega", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-noruega"],
  ["SE", "Suecia", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-suecia"],
  ["IS", "Islandia", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-islandia"],
  ["PL", "Polonia", "Europa", ["C", "E"], 230, "50 Hz", "que-enchufe-se-usa-en-polonia"],
  ["CZ", "República Checa (Praga)", "Europa", ["C", "E"], 230, "50 Hz", "que-enchufe-se-usa-en-republica-checa-praga"],
  ["HU", "Hungría (Budapest)", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-hungria-budapest"],
  ["HR", "Croacia", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-croacia"],
  ["AT", "Austria", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-austria"],
  ["RO", "Rumanía", "Europa", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-rumania"],
  ["CA", "Canadá", "América", ["A", "B"], 120, "60 Hz", "que-enchufe-se-usa-en-canada"],
  ["CU", "Cuba", "América", ["A", "B", "C", "L"], 110, "60 Hz", "que-enchufe-se-usa-en-cuba", "110V en viviendas y muchos hoteles, pero 220V con tomas europeas en varios resorts de Varadero y Cayos."],
  ["DO", "República Dominicana (Punta Cana)", "América", ["A", "B"], 110, "60 Hz", "que-enchufe-se-usa-en-republica-dominicana-punta-cana"],
  ["PR", "Puerto Rico", "América", ["A", "B"], 120, "60 Hz", "que-enchufe-se-usa-en-puerto-rico"],
  ["CR", "Costa Rica", "América", ["A", "B"], 120, "60 Hz", "que-enchufe-se-usa-en-costa-rica"],
  ["PA", "Panamá", "América", ["A", "B"], 120, "60 Hz", "que-enchufe-se-usa-en-panama"],
  ["EC", "Ecuador", "América", ["A", "B"], 120, "60 Hz", "que-enchufe-se-usa-en-ecuador"],
  ["UY", "Uruguay", "América", ["C", "F", "I", "L"], 220, "50 Hz", "que-enchufe-se-usa-en-uruguay"],
  ["BO", "Bolivia", "América", ["A", "C"], 230, "50 Hz", "que-enchufe-se-usa-en-bolivia", "230V en casi todo el país (aún existen tomas de 115V en zonas antiguas de La Paz)."],
  ["GT", "Guatemala", "América", ["A", "B"], 120, "60 Hz", "que-enchufe-se-usa-en-guatemala"],
  ["PY", "Paraguay", "América", ["C"], 220, "50 Hz", "que-enchufe-se-usa-en-paraguay"],
  ["VE", "Venezuela", "América", ["A", "B"], 120, "60 Hz", "que-enchufe-se-usa-en-venezuela"],
  ["CN", "China", "Asia", ["A", "C", "I"], 220, "50 Hz", "que-enchufe-se-usa-en-china", "Ojo: las aerolíneas chinas son muy estrictas exigiendo la etiqueta de Wh legible en Power Banks."],
  ["HK", "Hong Kong y Macao", "Asia", ["G"], 220, "50 Hz", "que-enchufe-se-usa-en-hong-kong-macao"],
  ["KR", "Corea del Sur", "Asia", ["C", "F"], 220, "60 Hz", "que-enchufe-se-usa-en-corea-del-sur", "Usa enchufe europeo Schuko F a 220V, pero a 60 Hz."],
  ["TW", "Taiwán", "Asia", ["A", "B"], 110, "60 Hz", "que-enchufe-se-usa-en-taiwan"],
  ["VN", "Vietnam", "Asia", ["A", "C", "G"], 220, "50 Hz", "que-enchufe-se-usa-en-vietnam"],
  ["ID", "Indonesia (Bali)", "Asia", ["C", "F"], 230, "50 Hz", "que-enchufe-se-usa-en-indonesia-bali", "Usa enchufe europeo Tipo C y F: los viajeros desde España no necesitan adaptador."],
  ["PH", "Filipinas", "Asia", ["A", "B", "C"], 220, "60 Hz", "que-enchufe-se-usa-en-filipinas", "Clavijas americanas Tipo A/B pero a 220V: cuidado con aparatos de 110V."],
  ["SG", "Singapur", "Asia", ["G"], 230, "50 Hz", "que-enchufe-se-usa-en-singapur"],
  ["MY", "Malasia", "Asia", ["G"], 240, "50 Hz", "que-enchufe-se-usa-en-malasia"],
  ["IN", "India", "Asia", ["C", "D", "M"], 230, "50 Hz", "que-enchufe-se-usa-en-india", "Estándar Tipo D (5A) y Tipo M (15A)."],
  ["MV", "Maldivas", "Asia", ["D", "G", "C"], 230, "50 Hz", "que-enchufe-se-usa-en-maldivas"],
  ["LK", "Sri Lanka", "Asia", ["D", "G", "M"], 230, "50 Hz", "que-enchufe-se-usa-en-sri-lanka"],
  ["NP", "Nepal", "Asia", ["C", "D", "M"], 230, "50 Hz", "que-enchufe-se-usa-en-nepal"],
  ["KH", "Camboya", "Asia", ["A", "C", "G"], 230, "50 Hz", "que-enchufe-se-usa-en-camboya"],
  ["QA", "Catar (Doha)", "Medio Oriente", ["G"], 240, "50 Hz", "que-enchufe-se-usa-en-catar-doha"],
  ["SA", "Arabia Saudita", "Medio Oriente", ["G"], 230, "60 Hz", "que-enchufe-se-usa-en-arabia-saudita"],
  ["JO", "Jordania", "Medio Oriente", ["C", "D", "F", "G", "J"], 230, "50 Hz", "que-enchufe-se-usa-en-jordania"],
  ["IL", "Israel", "Medio Oriente", ["C", "H"], 230, "50 Hz", "que-enchufe-se-usa-en-israel"],
  ["EG", "Egipto", "África", ["C", "F"], 220, "50 Hz", "que-enchufe-se-usa-en-egipto"],
  ["MA", "Marruecos", "África", ["C", "E"], 220, "50 Hz", "que-enchufe-se-usa-en-marruecos"],
  ["TZ", "Tanzania y Zanzíbar", "África", ["D", "G"], 230, "50 Hz", "que-enchufe-se-usa-en-tanzania-zanzibar"],
  ["KE", "Kenia", "África", ["G"], 240, "50 Hz", "que-enchufe-se-usa-en-kenia"],
  ["MU", "Isla Mauricio", "África", ["C", "G"], 230, "50 Hz", "que-enchufe-se-usa-en-mauricio"],
  ["AU", "Australia", "Oceanía", ["I"], 230, "50 Hz", "que-enchufe-se-usa-en-australia"],
  ["NZ", "Nueva Zelanda", "Oceanía", ["I"], 230, "50 Hz", "que-enchufe-se-usa-en-nueva-zelanda"],
  // Full Rest of World (125+ additional sovereign states & territories -> 197 total)
  ["AF", "Afganistán", "Asia", ["C", "F"], 220, "50 Hz"],
  ["AL", "Albania", "Europa", ["C", "F"], 230, "50 Hz"],
  ["AD", "Andorra", "Europa", ["C", "F"], 230, "50 Hz"],
  ["AO", "Angola", "África", ["C"], 220, "50 Hz"],
  ["AG", "Antigua y Barbuda", "América", ["A", "B"], 230, "60 Hz"],
  ["DZ", "Argelia", "África", ["C", "F"], 230, "50 Hz"],
  ["AM", "Armenia", "Europa", ["C", "F"], 230, "50 Hz"],
  ["AW", "Aruba", "América", ["A", "B", "F"], 120, "60 Hz"],
  ["AZ", "Azerbaiyán", "Asia", ["C", "F"], 220, "50 Hz"],
  ["BS", "Bahamas", "América", ["A", "B"], 120, "60 Hz"],
  ["BH", "Baréin", "Medio Oriente", ["G"], 230, "50 Hz"],
  ["BD", "Bangladés", "Asia", ["C", "D", "G", "K"], 220, "50 Hz"],
  ["BB", "Barbados", "América", ["A", "B"], 115, "50 Hz"],
  ["BY", "Bielorrusia", "Europa", ["C", "F"], 220, "50 Hz"],
  ["BZ", "Belice", "América", ["A", "B", "G"], 110, "60 Hz"],
  ["BJ", "Benín", "África", ["C", "E"], 220, "50 Hz"],
  ["BT", "Bután", "Asia", ["C", "D", "G"], 230, "50 Hz"],
  ["BA", "Bosnia y Herzegovina", "Europa", ["C", "F"], 230, "50 Hz"],
  ["BW", "Botsuana", "África", ["D", "G", "M"], 230, "50 Hz"],
  ["BN", "Brunéi", "Asia", ["G"], 240, "50 Hz"],
  ["BG", "Bulgaria", "Europa", ["C", "F"], 230, "50 Hz"],
  ["BF", "Burkina Faso", "África", ["C", "E"], 220, "50 Hz"],
  ["BI", "Burundi", "África", ["C", "E"], 220, "50 Hz"],
  ["CV", "Cabo Verde", "África", ["C", "F"], 230, "50 Hz"],
  ["CM", "Camerún", "África", ["C", "E"], 220, "50 Hz"],
  ["TD", "Chad", "África", ["C", "D", "E", "F"], 220, "50 Hz"],
  ["KM", "Comoras", "África", ["C", "E"], 220, "50 Hz"],
  ["CG", "República del Congo", "África", ["C", "E"], 230, "50 Hz"],
  ["CD", "República Democrática del Congo", "África", ["C", "D", "E"], 220, "50 Hz"],
  ["KP", "Corea del Norte", "Asia", ["C"], 220, "50 Hz"],
  ["CI", "Costa de Marfil", "África", ["C", "E"], 220, "50 Hz"],
  ["CW", "Curazao", "América", ["A", "B"], 127, "50 Hz"],
  ["DM", "Dominica", "América", ["D", "G"], 230, "50 Hz"],
  ["SV", "El Salvador", "América", ["A", "B"], 115, "60 Hz"],
  ["ER", "Eritrea", "África", ["C", "L"], 230, "50 Hz"],
  ["SK", "Eslovaquia", "Europa", ["C", "E"], 230, "50 Hz"],
  ["SI", "Eslovenia", "Europa", ["C", "F"], 230, "50 Hz"],
  ["EE", "Estonia", "Europa", ["C", "F"], 230, "50 Hz"],
  ["SZ", "Esuatini (Suazilandia)", "África", ["M"], 230, "50 Hz"],
  ["ET", "Etiopía", "África", ["C", "F"], 220, "50 Hz"],
  ["FJ", "Fiyi", "Oceanía", ["I"], 240, "50 Hz"],
  ["FI", "Finlandia", "Europa", ["C", "F"], 230, "50 Hz"],
  ["GA", "Gabón", "África", ["C"], 220, "50 Hz"],
  ["GM", "Gambia", "África", ["G"], 230, "50 Hz"],
  ["GE", "Georgia", "Europa", ["C", "F"], 220, "50 Hz"],
  ["GH", "Ghana", "África", ["D", "G"], 230, "50 Hz"],
  ["GI", "Gibraltar", "Europa", ["G"], 240, "50 Hz"],
  ["GD", "Granada", "América", ["G"], 230, "50 Hz"],
  ["GL", "Groenlandia", "América", ["C", "E", "F", "K"], 230, "50 Hz"],
  ["GN", "Guinea", "África", ["C", "F", "K"], 220, "50 Hz"],
  ["GQ", "Guinea Ecuatorial", "África", ["C", "E"], 220, "50 Hz"],
  ["GW", "Guinea-Bisáu", "África", ["C"], 220, "50 Hz"],
  ["GY", "Guyana", "América", ["A", "B", "D", "G"], 240, "60 Hz"],
  ["HT", "Haití", "América", ["A", "B"], 110, "60 Hz"],
  ["HN", "Honduras", "América", ["A", "B"], 110, "60 Hz"],
  ["IR", "Irán", "Medio Oriente", ["C", "F"], 220, "50 Hz"],
  ["IQ", "Irak", "Medio Oriente", ["C", "D", "G"], 230, "50 Hz"],
  ["JM", "Jamaica", "América", ["A", "B"], 110, "50 Hz"],
  ["KZ", "Kazajistán", "Asia", ["C", "F"], 220, "50 Hz"],
  ["KG", "Kirguistán", "Asia", ["C", "F"], 220, "50 Hz"],
  ["KI", "Kiribati", "Oceanía", ["I"], 240, "50 Hz"],
  ["XK", "Kosovo", "Europa", ["C", "F"], 230, "50 Hz"],
  ["KW", "Kuwait", "Medio Oriente", ["G"], 240, "50 Hz"],
  ["LA", "Laos", "Asia", ["A", "B", "C", "E", "F"], 230, "50 Hz"],
  ["LS", "Lesoto", "África", ["M"], 220, "50 Hz"],
  ["LV", "Letonia", "Europa", ["C", "F"], 230, "50 Hz"],
  ["LB", "Líbano", "Medio Oriente", ["A", "B", "C", "D", "G"], 230, "50 Hz"],
  ["LR", "Liberia", "África", ["A", "B", "C", "F"], 120, "60 Hz"],
  ["LY", "Libia", "África", ["C", "L"], 230, "50 Hz"],
  ["LI", "Liechtenstein", "Europa", ["C", "J"], 230, "50 Hz"],
  ["LT", "Lituania", "Europa", ["C", "F"], 230, "50 Hz"],
  ["LU", "Luxemburgo", "Europa", ["C", "F"], 230, "50 Hz"],
  ["MK", "Macedonia del Norte", "Europa", ["C", "F"], 230, "50 Hz"],
  ["MG", "Madagascar", "África", ["C", "E"], 220, "50 Hz"],
  ["MW", "Malaui", "África", ["G"], 230, "50 Hz"],
  ["ML", "Malí", "África", ["C", "E"], 220, "50 Hz"],
  ["MH", "Islas Marshall", "Oceanía", ["A", "B"], 120, "60 Hz"],
  ["MR", "Mauritania", "África", ["C"], 220, "50 Hz"],
  ["FM", "Micronesia", "Oceanía", ["A", "B"], 120, "60 Hz"],
  ["MD", "Moldavia", "Europa", ["C", "F"], 230, "50 Hz"],
  ["MC", "Mónaco", "Europa", ["C", "E", "F"], 230, "50 Hz"],
  ["MN", "Mongolia", "Asia", ["C", "E"], 230, "50 Hz"],
  ["ME", "Montenegro", "Europa", ["C", "F"], 230, "50 Hz"],
  ["MZ", "Mozambique", "África", ["C", "F", "M"], 220, "50 Hz"],
  ["MM", "Myanmar (Birmania)", "Asia", ["C", "D", "F", "G"], 230, "50 Hz"],
  ["NA", "Namibia", "África", ["D", "M"], 220, "50 Hz"],
  ["NR", "Nauru", "Oceanía", ["I"], 240, "50 Hz"],
  ["NI", "Nicaragua", "América", ["A", "B"], 120, "60 Hz"],
  ["NE", "Níger", "África", ["C", "D", "E", "F"], 220, "50 Hz"],
  ["NG", "Nigeria", "África", ["D", "G"], 230, "50 Hz"],
  ["OM", "Omán", "Medio Oriente", ["G"], 240, "50 Hz"],
  ["PK", "Pakistán", "Asia", ["C", "D"], 230, "50 Hz"],
  ["PW", "Palaos", "Oceanía", ["A", "B"], 120, "60 Hz"],
  ["PS", "Palestina", "Medio Oriente", ["C", "H"], 230, "50 Hz"],
  ["PG", "Papúa Nueva Guinea", "Oceanía", ["I"], 240, "50 Hz"],
  ["PF", "Polinesia Francesa (Tahití)", "Oceanía", ["A", "B", "C", "E"], 220, "60 Hz"],
  ["CF", "República Centroafricana", "África", ["C", "E"], 220, "50 Hz"],
  ["RW", "Ruanda", "África", ["C", "J"], 230, "50 Hz"],
  ["RU", "Rusia", "Europa", ["C", "F"], 220, "50 Hz"],
  ["WS", "Samoa", "Oceanía", ["I"], 230, "50 Hz"],
  ["KN", "San Cristóbal y Nieves", "América", ["D", "G"], 230, "60 Hz"],
  ["SM", "San Marino", "Europa", ["C", "F", "L"], 230, "50 Hz"],
  ["VC", "San Vicente y las Granadinas", "América", ["A", "C", "E", "G", "I", "K"], 230, "50 Hz"],
  ["LC", "Santa Lucía", "América", ["G"], 240, "50 Hz"],
  ["ST", "Santo Tomé y Príncipe", "África", ["C", "F"], 220, "50 Hz"],
  ["SN", "Senegal", "África", ["C", "D", "E", "K"], 230, "50 Hz"],
  ["RS", "Serbia", "Europa", ["C", "F"], 230, "50 Hz"],
  ["SC", "Seychelles", "África", ["G"], 240, "50 Hz"],
  ["SL", "Sierra Leona", "África", ["D", "G"], 230, "50 Hz"],
  ["SY", "Siria", "Medio Oriente", ["C", "E", "L"], 220, "50 Hz"],
  ["SO", "Somalia", "África", ["C"], 220, "50 Hz"],
  ["SD", "Sudán", "África", ["C", "D"], 230, "50 Hz"],
  ["SS", "Sudán del Sur", "África", ["C", "D"], 230, "50 Hz"],
  ["SR", "Surinam", "América", ["C", "F"], 127, "60 Hz"],
  ["TJ", "Tayikistán", "Asia", ["C", "F"], 220, "50 Hz"],
  ["TL", "Timor Oriental", "Asia", ["C", "E", "F", "I"], 220, "50 Hz"],
  ["TG", "Togo", "África", ["C"], 220, "50 Hz"],
  ["TO", "Tonga", "Oceanía", ["I"], 240, "50 Hz"],
  ["TT", "Trinidad y Tobago", "América", ["A", "B"], 115, "60 Hz"],
  ["TN", "Túnez", "África", ["C", "E"], 230, "50 Hz"],
  ["TM", "Turkmenistán", "Asia", ["C", "F"], 220, "50 Hz"],
  ["TV", "Tuvalu", "Oceanía", ["I"], 220, "50 Hz"],
  ["UA", "Ucrania", "Europa", ["C", "F"], 230, "50 Hz"],
  ["UG", "Uganda", "África", ["G"], 240, "50 Hz"],
  ["UZ", "Uzbekistán", "Asia", ["C", "F"], 220, "50 Hz"],
  ["VU", "Vanuatu", "Oceanía", ["I"], 230, "50 Hz"],
  ["VA", "Ciudad del Vaticano", "Europa", ["C", "F", "L"], 230, "50 Hz"],
  ["YE", "Yemen", "Medio Oriente", ["A", "D", "G"], 230, "50 Hz"],
  ["DJ", "Yibuti", "África", ["C", "E"], 220, "50 Hz"],
  ["ZM", "Zambia", "África", ["C", "D", "G"], 230, "50 Hz"],
  ["ZW", "Zimbabue", "África", ["D", "G"], 220, "50 Hz"],
  ["SB", "Islas Salomón", "Oceanía", ["G", "I"], 230, "50 Hz"],
  ["KY", "Islas Caimán", "América", ["A", "B"], 120, "60 Hz"],
  ["BM", "Bermudas", "América", ["A", "B"], 120, "60 Hz"],
  ["TC", "Islas Turcas y Caicos", "América", ["A", "B"], 120, "60 Hz"],
  ["VI", "Islas Vírgenes (EE. UU.)", "América", ["A", "B"], 110, "60 Hz"],
  ["NC", "Nueva Caledonia", "Oceanía", ["C", "F"], 220, "50 Hz"],
  ["FO", "Islas Feroe", "Europa", ["C", "E", "F", "K"], 230, "50 Hz"],
];

export const COUNTRIES_DB: CountryPowerInfo[] = RAW_COUNTRIES.map(
  ([code, name, region, plugs, voltage, frequency, articleSlug, tip]) => ({
    code,
    name,
    region,
    plugs,
    voltage,
    frequency,
    articleSlug,
    tip,
  })
);

export const POPULAR_ORIGINS = ["ES", "MX", "AR", "CO", "CL", "PE", "US", "UY", "EC", "GB"];
export const POPULAR_DESTINATIONS = ["US", "GB", "JP", "IT", "CH", "TH", "FR", "DE", "MX", "BR", "AE", "ZA", "AU", "ES"];

export type DeviceCategory = "usb-electronics" | "hair-appliance" | "cpap-medical" | "shaver-brush";

export interface CompatibilityResult {
  origin: CountryPowerInfo;
  destination: CountryPowerInfo;
  plugStatus: "compatible" | "partial" | "adapter-required";
  plugHeadline: string;
  plugDetail: string;
  voltageStatus: "safe" | "dual-check" | "danger-burn" | "underpowered";
  voltageHeadline: string;
  voltageDetail: string;
  recommendedQueryES: string;
  recommendedQueryUS: string;
  recommendedTitle: string;
  recommendedSubtitle: string;
  specialWarning?: string;
}

// Physical compatibility matrix: which destination sockets accept a given origin plug
const SOCKET_ACCEPTS: Record<PlugCode, PlugCode[]> = {
  A: ["A"],
  B: ["A", "B"],
  C: ["C"],
  D: ["D"],
  E: ["C", "E", "F"], // hybrid CEE 7/7 fits E
  F: ["C", "E", "F"], // hybrid CEE 7/7 fits F
  G: ["G"],
  H: ["C", "H"],
  I: ["I"],
  J: ["C", "J"],
  K: ["C", "E", "F", "K"],
  L: ["C", "L"],
  M: ["M"],
  N: ["C", "N"],
  O: ["C", "O"],
};

export function evaluateTripCompatibility(
  originCode: string,
  destCode: string,
  device: DeviceCategory
): CompatibilityResult {
  const origin = COUNTRIES_DB.find((c) => c.code === originCode) || COUNTRIES_DB[0];
  const destination = COUNTRIES_DB.find((c) => c.code === destCode) || COUNTRIES_DB[1];

  const acceptedAtDest = new Set<PlugCode>();
  for (const dp of destination.plugs) {
    for (const acc of SOCKET_ACCEPTS[dp] || [dp]) {
      acceptedAtDest.add(acc);
    }
  }

  const originFullyAccepted = origin.plugs.every((p) => acceptedAtDest.has(p));
  const originPartiallyAccepted = origin.plugs.some((p) => acceptedAtDest.has(p));

  let plugStatus: CompatibilityResult["plugStatus"] = "adapter-required";
  let plugHeadline = `Necesitas adaptador de enchufe (Tipo ${destination.plugs.join(" / ")})`;
  let plugDetail = `Tus clavijas de ${origin.name} (Tipo ${origin.plugs.join(", ")}) no encajan en las tomas de ${destination.name} (Tipo ${destination.plugs.join(", ")}).`;

  if (originFullyAccepted) {
    plugStatus = "compatible";
    plugHeadline = "Enchufes 100% compatibles sin adaptador";
    plugDetail = `Tus clavijas de ${origin.name} (Tipo ${origin.plugs.join(", ")}) encajan directamente en los tomacorrientes de ${destination.name} (Tipo ${destination.plugs.join(", ")}).`;
  } else if (originPartiallyAccepted) {
    plugStatus = "partial";
    plugHeadline = `Compatibilidad parcial: lleva adaptador Tipo ${destination.plugs.join("/")}`;
    plugDetail = `Los cargadores finos de 2 pines (como Europlug Tipo C o Tipo A) pueden encajar, pero tus enchufes gruesos con toma de tierra de ${origin.name} requerirán un adaptador para ${destination.name}.`;
  }

  const origLow = origin.voltage <= 135;
  const destLow = destination.voltage <= 135;
  const sameVoltageBand = origLow === destLow;

  let voltageStatus: CompatibilityResult["voltageStatus"] = "safe";
  let voltageHeadline = `Voltaje compatible (${origin.voltage}V → ${destination.voltage}V)`;
  let voltageDetail = `Ambos países operan en la misma banda de voltaje (${origin.voltage}V frente a ${destination.voltage}V). Tus equipos funcionarán con normalidad.`;

  if (!sameVoltageBand) {
    if (device === "usb-electronics") {
      voltageStatus = "dual-check";
      voltageHeadline = `Voltaje distinto (${origin.voltage}V → ${destination.voltage}V), seguro para electrónica bivoltaje`;
      voltageDetail = `Los cargadores originales de móviles, tablets y portátiles modernos son Dual Voltage (revisa que diga "INPUT: 100-240V ~ 50/60Hz" en la etiqueta). No necesitas transformador, solo el adaptador físico.`;
    } else if (origLow && !destLow) {
      voltageStatus = "danger-burn";
      voltageHeadline = `¡PELIGRO DE QUEMAR EL EQUIPO! (${origin.voltage}V → ${destination.voltage}V)`;
      voltageDetail = `Viajas de red ${origin.voltage}V a ${destination.voltage}V. Si tu ${
        device === "hair-appliance"
          ? "secador, rizador Dyson o plancha de pelo"
          : device === "cpap-medical"
            ? "máquina CPAP o fuente de alimentación"
            : "afeitadora o cepillo eléctrico"
      } NO indica "100-240V", se quemará al instante con un adaptador simple. Necesitas un equipo Dual Voltage o un convertidor 220V→110V adecuado.`;
    } else {
      voltageStatus = "underpowered";
      voltageHeadline = `Voltaje inferior en destino (${origin.voltage}V → ${destination.voltage}V)`;
      voltageDetail = `Pasas de ${origin.voltage}V a ${destination.voltage}V. Si el aparato NO es Dual Voltage (100-240V), funcionará a menos de la mitad de potencia o no encenderá (muy común en secadores y Dyson europeas al viajar a EE. UU. o Japón).`;
    }
  } else if (origin.frequency !== destination.frequency) {
    voltageDetail += ` Nota: cambia la frecuencia (${origin.frequency} → ${destination.frequency}), irrelevante para cargadores USB-C pero relevante para motores simples o relojes analógicos.`;
  }

  // Contextual Amazon recommendation tailored to exact destination + voltage needs
  let recommendedTitle = "TESSAN TS-WTA04 100W GaN — Adaptador Universal +200 Países";
  let recommendedSubtitle = "Cubre clavijas US/UK/EU/AU con 3 puertos USB-C PD hasta 100W para cargar portátil y móviles a la vez.";
  let recommendedQueryES = "TESSAN adaptador universal viaje 100W GaN";
  let recommendedQueryUS = "TESSAN universal travel adapter 100W GaN";
  let specialWarning: string | undefined = destination.tip;

  if (destination.plugs.includes("M") && !destination.plugs.includes("G")) {
    recommendedTitle = "TESSAN / Ceptics Adaptador Específico Tipo M (Sudáfrica / Namibia)";
    recommendedSubtitle = "Los adaptadores universales estándar NO entran en tomas Tipo M gigantes; lleva un adaptador dedicado Tipo M.";
    recommendedQueryES = "TESSAN adaptador enchufe Sudafrica Tipo M USB";
    recommendedQueryUS = "TESSAN South Africa Type M travel plug adapter USB";
  } else if (voltageStatus === "danger-burn" && device === "cpap-medical") {
    recommendedTitle = "BESTEK 300W Onda Sinusoidal Pura (Convertidor 220V a 110V)";
    recommendedSubtitle = "Protege electrónica sensible y equipos médicos de 110V en redes europeas/asiáticas de 230V.";
    recommendedQueryES = "BESTEK convertidor voltaje 220v a 110v 300W onda pura";
    recommendedQueryUS = "BESTEK 300W pure sine wave travel voltage converter 220v to 110v";
  } else if (voltageStatus === "danger-burn" && device === "hair-appliance") {
    recommendedTitle = "Secador / Plancha Dual Voltage (110–240V) o Convertidor 2000W";
    recommendedSubtitle = "Para cabello es mucho más seguro y ligero un secador/plancha Dual Voltage que un transformador pesado.";
    recommendedQueryES = "secador pelo viaje dual voltage 110 240v plegable";
    recommendedQueryUS = "BaBylissPRO dual voltage travel hair dryer flat iron";
  } else if (destination.plugs.length === 1 && destination.plugs[0] === "G") {
    recommendedTitle = "TESSAN / SKROSS Adaptador Específico Tipo G (Reino Unido, Irlanda, Dubái)";
    recommendedSubtitle = "Sujeción firme con fusible integrado BS 1363 y puertos USB-C para no perder estabilidad en pared.";
    recommendedQueryES = "TESSAN adaptador enchufe Reino Unido Tipo G USB-C";
    recommendedQueryUS = "TESSAN UK Type G travel plug adapter USB-C";
  } else if (destination.plugs.includes("I") && !destination.plugs.includes("F")) {
    recommendedTitle = "TESSAN / SKROSS Adaptador Tipo I (Australia, Nueva Zelanda, China, Argentina)";
    recommendedSubtitle = "Clavijas planas oblicuas en V con ajuste seguro y puertos USB de carga rápida.";
    recommendedQueryES = "TESSAN adaptador enchufe Australia China Argentina Tipo I USB";
    recommendedQueryUS = "TESSAN Australia China Argentina Type I travel adapter USB";
  } else if (plugStatus === "compatible") {
    recommendedTitle = "Anker Prime 100W GaN — Cargador Multipuerto Ultracompacto de Viaje";
    recommendedSubtitle = "No necesitas adaptador de clavija, pero un cargador GaN bivoltaje reemplaza 3 ladrillos pesados en la maleta.";
    recommendedQueryES = "Anker Prime 100W GaN cargador USB-C";
    recommendedQueryUS = "Anker Prime 100W GaN wall charger USB-C";
  }

  return {
    origin,
    destination,
    plugStatus,
    plugHeadline,
    plugDetail,
    voltageStatus,
    voltageHeadline,
    voltageDetail,
    recommendedQueryES,
    recommendedQueryUS,
    recommendedTitle,
    recommendedSubtitle,
    specialWarning,
  };
}
