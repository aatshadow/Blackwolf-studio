"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ArrowDownRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MaskText from "@/components/ui/MaskText";
import { useLang } from "@/lib/lang";

const COPY = {
  es: {
    headline: "Lo que sueles preguntar.",
    items: [
      {
        q: "¿Cuánto cuesta un proyecto?",
        a: "Depende del alcance. Webs desde 5k€, plataformas y apps a partir de 15k€. En la llamada te damos un rango honesto.",
      },
      {
        q: "¿Cuánto tardáis?",
        a: "Una web premium 3–6 semanas; plataformas y apps 1–3 meses. Siempre con un prototipo navegable temprano.",
      },
      {
        q: "¿De quién es el código?",
        a: "Tuyo, 100%. Te entregamos el repositorio y los accesos al finalizar.",
      },
      {
        q: "¿Hacéis mantenimiento?",
        a: "Sí, ofrecemos planes de soporte, evolución y crecimiento opcionales tras el lanzamiento.",
      },
      {
        q: "¿Trabajáis con mi sector?",
        a: "Hemos construido en hospitality, SaaS, fintech, ecommerce, IA y más. La calidad viaja entre sectores.",
      },
      {
        q: "¿Qué pasa en la llamada?",
        a: "30 minutos: entendemos tu proyecto, te proponemos un enfoque y un rango de inversión. Sin compromiso.",
      },
    ],
    closing: "¿Sigue una duda en el aire?",
    hint: "Resolvámosla en la llamada — sin compromiso.",
    cta: "Reservar una llamada",
  },
  en: {
    headline: "What you usually ask.",
    items: [
      {
        q: "How much does a project cost?",
        a: "It depends on scope. Websites from €5k, platforms and apps from €15k. On the call we give you an honest range.",
      },
      {
        q: "How long does it take?",
        a: "A premium website 3–6 weeks; platforms and apps 1–3 months. Always with an early navigable prototype.",
      },
      {
        q: "Who owns the code?",
        a: "You do, 100%. We hand over the repository and all access at the end.",
      },
      {
        q: "Do you offer maintenance?",
        a: "Yes, we offer optional support, evolution and growth plans after launch.",
      },
      {
        q: "Do you work in my industry?",
        a: "We've built in hospitality, SaaS, fintech, ecommerce, AI and more. Craft travels across industries.",
      },
      {
        q: "What happens on the call?",
        a: "30 minutes: we understand your project, propose an approach and an investment range. No commitment.",
      },
    ],
    closing: "Still a question in the air?",
    hint: "Let's settle it on the call — no commitment.",
    cta: "Book a call",
  },
} as const;

export default function FAQ() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" eyebrow={lang === "es" ? "Preguntas" : "FAQ"} index="05">
      {/* Decorative halo */}
      <div
        className="halo pointer-events-none"
        style={{
          top: "10%",
          left: "60%",
          width: "40rem",
          height: "40rem",
          background:
            "radial-gradient(circle, rgba(201,169,106,0.10), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
        {/* Left: headline column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <MaskText
            as="h2"
            text={t.headline}
            className="display text-[clamp(2rem,5vw,3.6rem)] leading-[1.02] text-pearl"
          />
          <Reveal delay={0.15} className="mt-8">
            <span className="rule-gold block w-24" />
          </Reveal>
        </div>

        {/* Right: accordion */}
        <div className="border-t border-line">
          {t.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.06} y={20}>
                <div
                  className={`group border-b border-line transition-colors duration-500 ${
                    isOpen ? "bg-graphite/40" : "hover:bg-graphite/25"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-5 py-7 text-left md:px-7 md:py-8"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-gold-deep tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-serif text-[clamp(1.05rem,2vw,1.4rem)] font-medium leading-snug transition-colors duration-300 ${
                          isOpen ? "text-gold-bright" : "text-pearl group-hover:text-bone"
                        }`}
                      >
                        {item.q}
                      </span>
                    </span>
                    <motion.span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-gold transition-colors duration-300 group-hover:border-gold/50"
                      animate={{ rotate: isOpen ? 135 : 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.5} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                          opacity: { duration: 0.35 },
                        }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="max-w-xl pb-8 pl-5 pr-12 text-[0.98rem] leading-relaxed text-mist md:pl-[3.4rem] md:pr-16">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}

          {/* Closing line + hint to booking */}
          <Reveal delay={0.1} className="mt-12">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-serif text-xl text-pearl">{t.closing}</p>
                <p className="mt-2 text-sm text-mist">{t.hint}</p>
              </div>
              <a
                href="#reserva"
                className="group inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.18em] text-gold transition-colors duration-300 hover:text-gold-bright sm:self-end"
              >
                <span>{t.cta}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" strokeWidth={1.5} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
