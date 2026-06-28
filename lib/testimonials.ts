/** Client testimonials — data-driven so you can add as many as you want.
 *  Just append objects to TESTIMONIALS. `kind` lets a page filter:
 *  "app" → shown on /apps, "web" → shown on /webs, "all" → both.
 *  (These are seed examples — replace with real quotes.) */

export type Testimonial = {
  quote: { es: string; en: string };
  name: string;
  role: { es: string; en: string };
  company: string;
  kind: "app" | "web" | "all";
  /** optional initials override; defaults to first letters of name */
  initials?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: {
      es: "Pasamos de una idea a una plataforma en producción en semanas. El nivel de diseño y de ingeniería no lo habíamos visto en ninguna agencia.",
      en: "We went from an idea to a production platform in weeks. We'd never seen this level of design and engineering in any agency.",
    },
    name: "Cliente APEX",
    role: { es: "Fundador", en: "Founder" },
    company: "APEX Closers",
    kind: "app",
  },
  {
    quote: {
      es: "Las landings nos posicionaron como la opción premium. Las llamadas agendadas subieron desde el primer mes.",
      en: "The landings positioned us as the premium option. Booked calls rose from the very first month.",
    },
    name: "Cliente Asesorías Suiza",
    role: { es: "Dirección", en: "Management" },
    company: "Asesorías Suiza",
    kind: "web",
  },
  {
    quote: {
      es: "Entienden el negocio, no solo el pixel. Cada decisión de diseño tenía una razón comercial detrás.",
      en: "They understand the business, not just the pixel. Every design decision had a commercial reason behind it.",
    },
    name: "Cliente Logística",
    role: { es: "COO", en: "COO" },
    company: "Cargonex",
    kind: "all",
  },
];

export function testimonialsFor(kind: "app" | "web") {
  return TESTIMONIALS.filter((t) => t.kind === kind || t.kind === "all");
}
