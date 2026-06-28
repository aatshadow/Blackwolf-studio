/** Real web work, grouped into "packs" (one client / funnel = one pack with
 *  many pages). Add packs freely; WebsGrid renders each as a card that opens a
 *  modal listing every page with its status and a Visit link. */

import type { Lang } from "./lang";

export type WebStatus = "live" | "staging" | "draft";

export type WebLink = {
  label: { es: string; en: string };
  url?: string;
  status: WebStatus;
};

export type WebPack = {
  id: string;
  name: string;
  category: { es: string; en: string };
  desc: { es: string; en: string };
  accent: string;
  /** highest status across the pack — drives the card badge */
  status: WebStatus;
  /** primary page (opens on the card's "Visit" shortcut) */
  url?: string;
  links: WebLink[];
};

const C = "https://central.blackwolfsec.io";

export const WEB_PACKS: WebPack[] = [
  {
    id: "apex-closers-web",
    name: "APEX Closers",
    category: { es: "Landing de producto · SaaS", en: "Product landing · SaaS" },
    desc: {
      es: "Landing de conversión para APEX Closers: la plataforma de ventas para closers de alto ticket con feedback de IA en tiempo real.",
      en: "Conversion landing for APEX Closers: the sales platform for high-ticket closers with real-time AI feedback.",
    },
    accent: "#F4D35E",
    status: "live",
    url: "https://democlosers.apex-aio.com/landing-page-179711",
    links: [
      { label: { es: "Landing principal", en: "Main landing" }, url: "https://democlosers.apex-aio.com/landing-page-179711", status: "live" },
    ],
  },
  {
    id: "cargonex-web",
    name: "Cargonex",
    category: { es: "Web de plataforma · Logística", en: "Platform site · Logistics" },
    desc: {
      es: "Web de la plataforma logística Cargonex: cotizador inteligente y gestión de operaciones DDP de extremo a extremo.",
      en: "Site for the Cargonex logistics platform: smart quoting and end-to-end DDP operations management.",
    },
    accent: "#16A9BE",
    status: "live",
    url: "https://web.cargonex.co/",
    links: [
      { label: { es: "Web principal", en: "Main site" }, url: "https://web.cargonex.co/", status: "live" },
    ],
  },
  {
    id: "lumora-web",
    name: "Lumora",
    category: { es: "E-commerce / producto", en: "E-commerce / product" },
    desc: {
      es: "Tienda de producto para Lumora: cortadora inalámbrica profesional con cuchilla Zero-Gapped. Landing de conversión con checkout.",
      en: "Product store for Lumora: a professional cordless Zero-Gapped clipper. Conversion landing with checkout.",
    },
    accent: "#C8A24E",
    status: "staging",
    url: "https://lumora-alpha-eight.vercel.app/",
    links: [
      { label: { es: "Tienda / Landing", en: "Store / Landing" }, url: "https://lumora-alpha-eight.vercel.app/", status: "staging" },
    ],
  },
  {
    id: "asesorias-suiza",
    name: "Asesorías Suiza",
    category: { es: "Funnels & landings · Asesoría", en: "Funnels & landings · Consulting" },
    desc: {
      es: "Sistema de captación completo para Swiss Consulting: landings, VSL de diagnóstico, páginas de gracias y embudos de webinar para dos líneas (Emigrar y Seguros).",
      en: "A full acquisition system for Swiss Consulting: landings, diagnostic VSLs, thank-you pages and webinar funnels across two lines (Relocation and Insurance).",
    },
    accent: "#E0C181",
    status: "staging",
    url: `${C}/swiss-consulting`,
    links: [
      { label: { es: "Landing test · Portillo (Emigrar)", en: "Landing test · Portillo (Relocation)" }, url: `${C}/swiss-consulting`, status: "staging" },
      { label: { es: "VSL diagnóstico · Portillo", en: "Diagnostic VSL · Portillo" }, url: `${C}/swiss-consulting/diagnostico`, status: "staging" },
      { label: { es: "Reservada / Gracias · Portillo", en: "Booked / Thanks · Portillo" }, url: `${C}/swiss-consulting/reservada`, status: "staging" },
      { label: { es: "Landing test · Lukas (Seguros)", en: "Landing test · Lukas (Insurance)" }, url: `${C}/swiss-seguros`, status: "staging" },
      { label: { es: "VSL diagnóstico · Lukas", en: "Diagnostic VSL · Lukas" }, url: `${C}/swiss-seguros/diagnostico`, status: "staging" },
      { label: { es: "Reservada / Gracias · Lukas", en: "Booked / Thanks · Lukas" }, url: `${C}/swiss-seguros/reservada`, status: "staging" },
      { label: { es: "Onboarding + Plan", en: "Onboarding + Plan" }, status: "draft" },
      { label: { es: "Webinar · Landing (Portillo)", en: "Webinar · Landing (Portillo)" }, url: `${C}/AsesoriaSuizaWebinar`, status: "draft" },
      { label: { es: "Webinar · Agendar llamada (Portillo)", en: "Webinar · Book a call (Portillo)" }, url: `${C}/AsesoriaSuizaWebinar/agendar`, status: "draft" },
      { label: { es: "Webinar · Con trabajo (Portillo)", en: "Webinar · Employed (Portillo)" }, url: `${C}/AsesoriaSuizaWebinar/con-trabajo`, status: "draft" },
      { label: { es: "Webinar · Replay (Portillo)", en: "Webinar · Replay (Portillo)" }, url: `${C}/AsesoriaSuizaWebinar/replay`, status: "draft" },
      { label: { es: "Webinar · Landing (Lukas)", en: "Webinar · Landing (Lukas)" }, url: `${C}/LukasWebinar`, status: "draft" },
      { label: { es: "Webinar · Agendar llamada (Lukas)", en: "Webinar · Book a call (Lukas)" }, url: `${C}/LukasWebinar/agendar`, status: "draft" },
      { label: { es: "Webinar · Con trabajo (Lukas)", en: "Webinar · Employed (Lukas)" }, url: `${C}/LukasWebinar/con-trabajo`, status: "draft" },
      { label: { es: "Webinar · Replay (Lukas)", en: "Webinar · Replay (Lukas)" }, url: `${C}/LukasWebinar/replay`, status: "draft" },
    ],
  },
  {
    id: "detras-de-camara",
    name: "Detrás de Cámaras",
    category: { es: "Funnels & info-producto · AbelCasal", en: "Funnels & info-product · AbelCasal" },
    desc: {
      es: "Ecosistema de lanzamiento para AbelCasal: web principal, embudo post-evento (agenda y replay), VSL, sales letter y bonus de webinar.",
      en: "A launch ecosystem for AbelCasal: main site, post-event funnel (agenda and replay), VSL, sales letter and webinar bonuses.",
    },
    accent: "#5FD3A0",
    status: "staging",
    url: "https://detrasdecamara.org/",
    links: [
      { label: { es: "Web principal", en: "Main site" }, url: "https://detrasdecamara.org/", status: "staging" },
      { label: { es: "Agenda · Post-evento", en: "Agenda · Post-event" }, url: "https://detrasdecamara.org/agenda", status: "staging" },
      { label: { es: "Replay · Post-evento", en: "Replay · Post-event" }, url: "https://detrasdecamara.org/replay", status: "staging" },
      { label: { es: "VSL · Vídeo de ventas", en: "VSL · Sales video" }, url: "https://detrasdecamara.org/vsl", status: "staging" },
      { label: { es: "Sales Letter", en: "Sales Letter" }, url: "https://detrasdecamara.org/pagina2", status: "draft" },
      { label: { es: "Bonus · Conseguir clientes desde 0", en: "Bonus · Get clients from zero" }, url: "https://detrasdecamara.org/conseguir-clientes", status: "draft" },
      { label: { es: "Bonus · Crea tu marca personal", en: "Bonus · Build your personal brand" }, url: "https://detrasdecamara.org/marca-personal", status: "draft" },
      { label: { es: "Bonus · Cómo presupuestar (3 niveles)", en: "Bonus · How to quote (3 tiers)" }, url: "https://detrasdecamara.org/comopresupuestar", status: "draft" },
    ],
  },
  {
    id: "en-forma-con-hugo",
    name: "En Forma con Hugo",
    category: { es: "Fitness · VSL & agendas", en: "Fitness · VSL & scheduling" },
    desc: {
      es: "Embudo de captación y agenda para En Forma con Hugo: VSL, calculadora de calorías como lead magnet y sistema de revisiones.",
      en: "Acquisition and scheduling funnel for En Forma con Hugo: VSL, a calorie calculator lead magnet and a check-in system.",
    },
    accent: "#37C8E0",
    status: "live",
    url: "https://web.enformaconhugo.com",
    links: [
      { label: { es: "VSL", en: "VSL" }, url: "https://web.enformaconhugo.com", status: "live" },
      { label: { es: "Calculadora de calorías (Elite Magnet)", en: "Calorie calculator (Elite Magnet)" }, url: "https://web.enformaconhugo.com/calculadora", status: "live" },
      { label: { es: "Revisiones / Agendas", en: "Check-ins / Scheduling" }, url: `${C}/revisiones`, status: "live" },
    ],
  },
];

export function webStatusLabel(s: WebStatus, lang: Lang) {
  const map = {
    live: { es: "En vivo", en: "Live" },
    staging: { es: "Staging", en: "Staging" },
    draft: { es: "Borrador", en: "Draft" },
  } as const;
  return map[s][lang];
}

export function webStatusColor(s: WebStatus) {
  return s === "live" ? "#8FB77A" : s === "staging" ? "#E0C181" : "#6C7486";
}
