"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { PenTool, Code2, BrainCircuit, Gauge } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MaskText from "@/components/ui/MaskText";
import { useLang } from "@/lib/lang";

type Pillar = {
  icon: typeof PenTool;
  kicker: string;
  title: string;
  text: string;
};

const COPY = {
  es: {
    eyebrow: "El estudio",
    index: "/ 03",
    watermark: "Estudio",
    // Split so the gold-foil span lands on "recuerda."
    line1: "No hacemos páginas.",
    line2a: "Construimos productos que la gente",
    line2b: "recuerda.",
    sub: "Un colectivo reducido de diseño e ingeniería. Pocos clientes, una obsesión: que cada producto se sienta inevitable.",
    pillars: [
      {
        icon: PenTool,
        kicker: "01 — Diseño",
        title: "Diseño que vende",
        text: "Cada pixel tiene una intención comercial.",
      },
      {
        icon: Code2,
        kicker: "02 — Ingeniería",
        title: "Ingeniería real",
        text: "Sin plantillas. Código que escala y rinde.",
      },
      {
        icon: BrainCircuit,
        kicker: "03 — Inteligencia",
        title: "IA de verdad",
        text: "Agentes, voz y automatización, no humo.",
      },
      {
        icon: Gauge,
        kicker: "04 — Tempo",
        title: "Velocidad de estudio",
        text: "Boutique: hablas con quien construye.",
      },
    ] as Pillar[],
  },
  en: {
    eyebrow: "The studio",
    index: "/ 03",
    watermark: "Studio",
    line1: "We don't make pages.",
    line2a: "We build products people",
    line2b: "remember.",
    sub: "A small collective of design and engineering. Few clients, one obsession: making every product feel inevitable.",
    pillars: [
      {
        icon: PenTool,
        kicker: "01 — Design",
        title: "Design that sells",
        text: "Every pixel carries commercial intent.",
      },
      {
        icon: Code2,
        kicker: "02 — Engineering",
        title: "Real engineering",
        text: "No templates. Code that scales and performs.",
      },
      {
        icon: BrainCircuit,
        kicker: "03 — Intelligence",
        title: "Real AI",
        text: "Agents, voice and automation — no smoke.",
      },
      {
        icon: Gauge,
        kicker: "04 — Tempo",
        title: "Studio speed",
        text: "Boutique: you talk to who builds it.",
      },
    ] as Pillar[],
  },
} as const;

export default function Manifesto() {
  const { lang } = useLang();
  const t = COPY[lang];

  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const watermarkOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, 0.05, 0]
  );

  const pillarsRef = useRef<HTMLDivElement>(null);
  const pillarsInView = useInView(pillarsRef, { once: true, amount: 0.3 });

  return (
    <Section id="estudio" eyebrow={t.eyebrow} index={t.index}>
      <div ref={wrapRef} className="relative">
        {/* Faint giant serif watermark — drifts on scroll, never busy */}
        <motion.span
          aria-hidden
          style={{ y: watermarkY, opacity: watermarkOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-serif font-light italic leading-none text-pearl text-[clamp(8rem,28vw,22rem)]"
        >
          {t.watermark}
        </motion.span>

        {/* Champagne halo behind the statement */}
        <span
          aria-hidden
          className="halo"
          style={{
            top: "-6rem",
            left: "50%",
            width: "44rem",
            height: "44rem",
            transform: "translateX(-50%)",
            background:
              "radial-gradient(closest-side, rgba(201,169,106,0.16), rgba(201,169,106,0) 70%)",
          }}
        />

        {/* HUGE centered statement */}
        <div className="relative mx-auto max-w-5xl text-center">
          <MaskText
            as="h2"
            text={t.line1}
            className="display text-[clamp(2.4rem,7vw,5.5rem)] text-pearl"
          />
          <MaskText
            as="h2"
            text={t.line2a}
            delay={0.12}
            className="display mt-1 text-[clamp(2.4rem,7vw,5.5rem)] text-pearl"
          />
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.95,
                delay: 0.32,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="display block text-[clamp(2.4rem,7vw,5.5rem)] leading-[1.02]"
            >
              <span className="italic gold-foil">{t.line2b}</span>
            </motion.span>
          </div>

          <Reveal delay={0.5} y={20}>
            <p className="mx-auto mt-9 max-w-2xl text-balance font-sans text-base leading-relaxed text-mist md:text-lg">
              {t.sub}
            </p>
          </Reveal>
        </div>

        {/* Hairline divider */}
        <Reveal delay={0.1} className="mt-16 md:mt-24">
          <div className="rule-gold mx-auto max-w-5xl opacity-60" />
        </Reveal>

        {/* PILLARS */}
        <div
          ref={pillarsRef}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-2 md:mt-16 md:grid-cols-4"
        >
          {t.pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                animate={
                  pillarsInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 24 }
                }
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative bg-obsidian px-7 py-10 transition-colors duration-500 hover:bg-ink"
              >
                {/* top gold sweep on hover */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100" />

                <Icon
                  className="mb-7 h-5 w-5 text-gold-deep transition-colors duration-500 group-hover:text-gold-bright"
                  strokeWidth={1.4}
                />
                <div className="eyebrow mb-3 text-faint transition-colors duration-500 group-hover:text-gold">
                  {p.kicker}
                </div>
                <h3 className="font-serif text-xl font-light leading-tight text-pearl md:text-2xl">
                  {p.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-mist">
                  {p.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
