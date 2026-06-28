import type { Lang } from "./lang";

export type Palette = {
  bg: string; // deep panel background
  accent: string; // primary accent
  accent2: string; // secondary accent
  ink: string; // headline ink on the panel
};

export type Project = {
  id: string;
  index: string; // "01"
  name: string;
  category: { es: string; en: string };
  tagline: { es: string; en: string };
  highlights: { es: string[]; en: string[] };
  stack: string[];
  metric?: { value: string; label: { es: string; en: string } };
  palette: Palette;
  live?: string;
  /** Real screenshot in /public/work/<id>.png. When set, the panel shows the
   *  actual product inside the browser frame instead of the stylized mock. */
  image?: string;
};

/** The 10 hero case studies — the horizontal filmstrip. Each panel
 *  adopts its own palette as it scrolls into view (palette morph). */
export const SHOWCASE: Project[] = [
  {
    id: "portfolio-3d",
    index: "01",
    name: "Portfolio Ejecutivo 3D",
    category: { es: "Experiencia 3D inmersiva", en: "Immersive 3D experience" },
    tagline: {
      es: "Un portfolio de grado inversión: escena 3D con anillos de oro, un globo terráqueo de rutas y una línea de tiempo con física de resortes.",
      en: "An investment-grade portfolio: a 3D hero of gold rings, a globe of flight paths and a spring-physics timeline.",
    },
    highlights: {
      es: [
        "Héroe 3D parallax con anillos de oro y retrato (Three.js / R3F + postprocessing)",
        "Globo terráqueo rotatorio con pines de ciudades y rutas curvas",
        "Línea de tiempo horizontal con física de resortes",
      ],
      en: [
        "Parallax 3D hero with gold rings and a portrait plane (Three.js / R3F + postprocessing)",
        "Rotating globe with pulsing city pins and curved flight paths",
        "Horizontal spring-physics timeline",
      ],
    },
    stack: ["Next.js", "Three.js", "R3F", "GSAP", "Lenis"],
    palette: { bg: "#0F0805", accent: "#E0C181", accent2: "#8B5A2B", ink: "#F4ECD8" },
  },
  {
    id: "bw-manufactures",
    index: "02",
    name: "Black Wolf Manufactures",
    category: { es: "Web corporativa cinemática", en: "Cinematic enterprise site" },
    tagline: {
      es: "Una web deep-space-noir que abre con una intro de 8 escenas y un contador de coste que sube hasta 999.999 €.",
      en: "A deep-space-noir site opening with an 8-scene cinematic intro and a cost counter climbing to €999,999.",
    },
    highlights: {
      es: [
        "Intro cinemática secuencial de 8 escenas con líneas de transición y letterboxing",
        "Fondo nebulosa con 4 nebulosas en ciclos de 12-20s y campo de estrellas",
        "Héroe con revelado de texto blur-unblur en curva (0.16,1,0.3,1)",
      ],
      en: [
        "8-scene cinematic intro with glowing transition lines and letterboxing",
        "GPU nebula background: 4 nebulas on 12-20s pulse cycles, twinkling starfield",
        "Word-reveal hero with blur-unblur transitions on a (0.16,1,0.3,1) curve",
      ],
    },
    stack: ["Next.js 15", "GSAP", "Framer Motion", "Lenis"],
    palette: { bg: "#050510", accent: "#60A5FA", accent2: "#F97316", ink: "#E4E4E7" },
    image: "/work/bw-manufactures.png",
  },
  {
    id: "meridian",
    index: "03",
    name: "Meridian — Hotel Growth Studio",
    category: { es: "Web de hotel & hospitality", en: "Premium hospitality" },
    tagline: {
      es: "Marca de lujo del Mar Negro: preloader cinético, botones magnéticos y revelados de titular palabra a palabra.",
      en: "A Black Sea luxury brand with a kinetic preloader, magnetic buttons and word-by-word mask reveals.",
    },
    highlights: {
      es: [
        "Preloader cinético: logomarca, nombre, línea de horizonte dorada y coordenadas",
        "Botones magnéticos con física de resortes + cursor dot-to-ring dorado",
        "Héroe parallax multicapa con viñetas, grano de film y fade en scroll",
      ],
      en: [
        "Kinetic preloader: logomark, brand name, gold horizon line and coordinates",
        "Magnetic spring buttons + a dot-to-ring gold cursor",
        "Multi-layer parallax hero with vignettes, film grain and scroll fade",
      ],
    },
    stack: ["Vite", "React 19", "Tailwind v4", "Framer Motion", "Lenis"],
    palette: { bg: "#0E2F3D", accent: "#C8A24E", accent2: "#1C5066", ink: "#FAF7F1" },
    image: "/work/meridian.png",
  },
  {
    id: "calypso",
    index: "04",
    name: "Calypso Blue",
    category: { es: "Web de hotel & hospitality", en: "Premium hospitality" },
    tagline: {
      es: "Hotel frente al mar con dock de reserva en cristal esmerilado, clima en vivo y matriz de precios por temporada.",
      en: "A seafront hotel with a living frosted-glass booking dock, live weather and a season-aware price matrix.",
    },
    highlights: {
      es: [
        "Dock de reserva en cristal esmerilado con re-anclaje al hacer scroll",
        "Integración de clima en vivo (Open-Meteo) y matriz de precios por temporada",
        "Preloader (sol → CALYPSO → horizonte → panel) + scrollbar a medida",
      ],
      en: [
        "Frosted-glass booking dock with sticky re-docking on scroll",
        "Live weather (Open-Meteo) and a season-aware price matrix",
        "Preloader (sun → CALYPSO → horizon → panel) + custom morphing scrollbar",
      ],
    },
    stack: ["React 19", "Vite 6", "Framer Motion", "Lenis"],
    palette: { bg: "#083C4E", accent: "#16A9BE", accent2: "#FF6F5B", ink: "#F7F1E4" },
    image: "/work/calypso.png",
  },
  {
    id: "apex",
    index: "05",
    name: "APEX — Business OS",
    category: { es: "SaaS multi-tenant", en: "Multi-tenant business OS" },
    tagline: {
      es: "Sistema operativo de negocio platino-sobre-OLED: CRM, pipeline, agenda, agentes IA y analítica, con motor de 4 temas.",
      en: "A platinum-on-OLED business OS — CRM, pipeline, calendar, AI agents and analytics — with a 4-theme engine.",
    },
    highlights: {
      es: [
        "Sistema de 4 temas (dark/light/obsidian/pizarra) con edge-lighting",
        "Orbe de voz con anillos de partículas y cambios de color por estado",
        "Dashboards Recharts con KPIs, filtros de periodo y barras animadas",
      ],
      en: [
        "4-theme system (dark/light/obsidian/pizarra) with inset edge-lighting",
        "Voice orb with particle rings and state-aware color shifts",
        "Recharts dashboards with KPI tiles, period filters and animated bars",
      ],
    },
    stack: ["React 19", "Vite 7", "Supabase", "Anthropic SDK", "Tauri"],
    palette: { bg: "#06070A", accent: "#F4D35E", accent2: "#8AC8E0", ink: "#D5DAE3" },
    image: "/work/apex.png",
  },
  {
    id: "wolftrader",
    index: "06",
    name: "WolfTrader Terminal",
    category: { es: "Plataforma trading & fintech", en: "Trading & fintech platform" },
    tagline: {
      es: "Terminal editorial de trading —Financial Times cruzado con Bloomberg— donde diseñas estrategias IA y autorizas su ejecución.",
      en: "An editorial trading terminal — Financial Times meets Bloomberg — where you design AI strategies and authorize execution.",
    },
    highlights: {
      es: [
        "Onboarding de 13 capítulos con transiciones cinemáticas",
        "Ticker de Binance en vivo + curvas de equity sin gridlines",
        "Grid editorial asimétrico de 12 columnas con numerales tabulares",
      ],
      en: [
        "13-chapter onboarding with cinematic chapter transitions",
        "Live Binance ticker + gridline-free equity curves",
        "Asymmetric 12-column editorial grid with tabular numerics",
      ],
    },
    stack: ["Next.js", "Recharts", "Zustand", "Framer Motion"],
    palette: { bg: "#07070A", accent: "#D4A84A", accent2: "#8FB77A", ink: "#F4EFE6" },
    image: "/work/wolftrader.png",
  },
  {
    id: "kira",
    index: "07",
    name: "KIRA — Operating Intelligence",
    category: { es: "Herramientas & agentes IA", en: "AI tools & agents" },
    tagline: {
      es: "Un OS para founders en cian-hextech que funde tareas, reuniones, hábitos, voz IA y agentes autónomos en un único centro cognitivo.",
      en: "A hextech-cyan founder OS fusing tasks, meetings, habits, voice AI and autonomous agents into one cognitive command center.",
    },
    highlights: {
      es: [
        "Orbe KIRA con glow cian que respira y anillos de activación",
        "Logo animado en canvas con red de partículas y simulación de onda",
        "Interfaz de voz con transcripción en vivo y respuesta IA en streaming",
      ],
      en: [
        "Animated KIRA orb with breathing cyan glow and multi-ring states",
        "Canvas logo with a particle network and wave simulation",
        "Voice interface with live transcription and streaming AI response",
      ],
    },
    stack: ["Next.js 16", "Supabase", "Anthropic", "Google Calendar"],
    palette: { bg: "#070A12", accent: "#00D4FF", accent2: "#8B5CF6", ink: "#E6F6FF" },
  },
  {
    id: "money-matrix",
    index: "08",
    name: "The Money Matrix",
    category: { es: "Funnel de alta conversión", en: "High-converting funnel" },
    tagline: {
      es: "Funnel financiero estilo dossier: fondo aurora + matriz de puntos, consola IA con efecto máquina de escribir y CTA sticky inteligente.",
      en: "A dossier-grade financial funnel: aurora + dot-matrix background, a typewriter AI console and a smart sticky CTA.",
    },
    highlights: {
      es: [
        "Fondo de profundidad: aurora + matriz de puntos + grano",
        "Consola 'Money AI' con efecto máquina de escribir secuencial",
        "CTA sticky inteligente (12-96% del scroll) hacia checkout",
      ],
      en: [
        "Depth background: aurora gradient + dot matrix + grain",
        "'Money AI' console with a sequential typewriter effect",
        "Smart sticky CTA revealing across a 12-96% scroll range",
      ],
    },
    stack: ["Next.js 15", "Framer Motion", "Whop"],
    palette: { bg: "#05070A", accent: "#34E29A", accent2: "#E7B768", ink: "#ECF1EC" },
    image: "/work/money-matrix.png",
  },
  {
    id: "bw-dashboards",
    index: "09",
    name: "Black Wolf Dashboards",
    category: { es: "SaaS multi-tenant", en: "Multi-tenant business OS" },
    tagline: {
      es: "Centro de mando enterprise en cristal esmerilado con sistema de partículas tras el cursor, orbes a la deriva y 'río de luz'.",
      en: "A frosted-glass enterprise command center with a cursor-trail particle system, drifting orbs and a 'river of light'.",
    },
    highlights: {
      es: [
        "Sistema de partículas tras el cursor con ruido simplex",
        "Tarjetas glass con iluminación direccional sobre 3 orbes a la deriva",
        "Animación 'río de luz' y cascadas de glow + Recharts sobre cristal",
      ],
      en: [
        "Cursor-trail particle system driven by simplex noise",
        "Glass cards with directional lighting over 3 drifting orbs",
        "'River of light' flow + waterfall glow, Recharts on glass",
      ],
    },
    stack: ["React 19", "Tailwind v4", "shadcn/ui", "Recharts"],
    palette: { bg: "#070708", accent: "#FFFFFF", accent2: "#9AA3B2", ink: "#F0F0F0" },
    image: "/work/bw-dashboards.png",
  },
  {
    id: "nox",
    index: "10",
    name: "NOX",
    category: { es: "Inteligencia de contenido IA", en: "AI content intelligence" },
    tagline: {
      es: "Centro de mando de contenido y paid media en negro + volt, con halos que respiran, intro de trazo de logo y orbe Oracle IA.",
      en: "A dark + neon-volt content & paid-media command center with breathing halos, a logo-stroke intro and an AI Oracle orb.",
    },
    highlights: {
      es: [
        "Fondo atmosférico con halos que respiran, grano e intro de cascada de letras",
        "Orbe de chat 'Oracle' IA con glow pulsante",
        "Gráficos SVG a medida con acentos volt y tooltips inteligentes",
      ],
      en: [
        "Atmospheric breathing-halo background, grain and a letter-cascade intro",
        "Floating 'Oracle' AI chat orb with pulsing glow",
        "Custom SVG charts with volt accents and smart tooltips",
      ],
    },
    stack: ["Vite 6", "React 19", "Express", "Anthropic", "Meta API"],
    palette: { bg: "#060607", accent: "#F5FF00", accent2: "#6FB7FF", ink: "#F2F4D8" },
  },
];

/** Real, live applications in production — the vertical "Nuestras aplicaciones"
 *  section. Each card links straight to the running app. Edit names / copy
 *  freely; the login-gated ones simply open the app. */
export type App = {
  name: string;
  /** Live URL. Omit for apps with no public site yet (renders "coming soon"). */
  url?: string;
  host?: string; // shown as the small visit label
  category: { es: string; en: string };
  desc: { es: string; en: string };
  stack: string[];
  accent: string; // per-card accent color
  /** Optional demo video. Paste an .mp4 URL or a YouTube/Vimeo link — the card
   *  shows a "Ver vídeo" button that opens it in a player modal. */
  video?: string;
};

export const APPS: App[] = [
  {
    name: "APEX Closers",
    url: "https://democlosers.apex-aio.com/landing-page-179711",
    host: "apex-aio.com",
    category: {
      es: "Plataforma para closers de alto ticket",
      en: "Platform for high-ticket closers",
    },
    desc: {
      es: "Registra tus llamadas automáticamente, te da feedback en tiempo real con IA y construye un portafolio de ventas verificable para cerrar más y mejores acuerdos.",
      en: "Automatically logs your calls, gives real-time AI feedback and builds a verifiable sales portfolio to close more and better deals.",
    },
    stack: ["IA", "Voz", "CRM"],
    accent: "#F4D35E",
  },
  {
    name: "Cargonex",
    url: "https://web.cargonex.co/",
    host: "web.cargonex.co",
    category: { es: "Logística & freight tech", en: "Logistics & freight tech" },
    desc: {
      es: "Plataforma logística de extremo a extremo con cotizador inteligente y gestión de operaciones DDP.",
      en: "End-to-end logistics platform with smart quoting and DDP operations management.",
    },
    stack: ["Next.js", "IA", "Logística"],
    accent: "#16A9BE",
    // video: "https://…",  ← pega aquí el vídeo demo
  },
  {
    name: "Black Wolf Central",
    url: "https://central.blackwolfsec.io/blackwolfsec",
    host: "central.blackwolfsec.io",
    category: { es: "Centro de operaciones", en: "Operations hub" },
    desc: {
      es: "El centro de mando interno de Black Wolf: operaciones, clientes y proyectos en un solo panel.",
      en: "Black Wolf's internal command center: operations, clients and projects in a single hub.",
    },
    stack: ["Next.js", "Supabase"],
    accent: "#E0C181",
  },
  {
    name: "Black Wolf Sec",
    // No public site yet — card shows "coming soon" and does not link anywhere.
    category: { es: "Ciberseguridad", en: "Cybersecurity" },
    desc: {
      es: "Plataforma de ciberseguridad: monitorización, gestión y respuesta para proteger tu negocio.",
      en: "Cybersecurity platform: monitoring, management and response to protect your business.",
    },
    stack: ["Seguridad", "Monitorización"],
    accent: "#60A5FA",
  },
];

/** Compact archive — proof of breadth (35 products shipped). */
export const ARCHIVE: { name: string; tag: { es: string; en: string } }[] = [
  { name: "Black Wolf Corporate", tag: { es: "Web corporativa", en: "Corporate site" } },
  { name: "Hotel Oman", tag: { es: "Hospitality", en: "Hospitality" } },
  { name: "Chaika Hotel", tag: { es: "Hospitality", en: "Hospitality" } },
  { name: "Método Black Wolf", tag: { es: "Funnel B2B", en: "B2B funnel" } },
  { name: "APEX for Sales", tag: { es: "SaaS de ventas", en: "Sales SaaS" } },
  { name: "Drakma Platform", tag: { es: "SaaS Next.js", en: "Next.js SaaS" } },
  { name: "Plataforma logística DDP", tag: { es: "Cotizador IA · cliente", en: "AI quoting · client" } },
  { name: "ERP de fabricación a medida", tag: { es: "ERP · cliente", en: "ERP · client" } },
  { name: "Dashboard BI academia", tag: { es: "BI · cliente", en: "BI · client" } },
  { name: "Funnel de mentoría VSL", tag: { es: "Funnel · cliente", en: "Funnel · client" } },
  { name: "Gestor de tienda FBA", tag: { es: "Dashboard ops", en: "Ops dashboard" } },
  { name: "HARD75", tag: { es: "App de hábitos", en: "Habit app" } },
];

export function projectText(p: Project, lang: Lang) {
  return {
    category: p.category[lang],
    tagline: p.tagline[lang],
    highlights: p.highlights[lang],
  };
}
