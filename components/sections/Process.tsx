"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Compass, Clapperboard, Cpu, Rocket } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MaskText from "@/components/ui/MaskText";
import { useLang } from "@/lib/lang";

const COPY = {
  es: {
    headline: "De la idea al lanzamiento, sin fricción.",
    intro:
      "Un proceso de cuatro fases pensado para moverse rápido sin perder el nivel. Cada entrega es navegable, medible y tuya.",
    durationLabel: "duración",
    steps: [
      {
        n: "01",
        title: "Estrategia & Diseño",
        desc: "Entendemos el negocio y diseñamos la dirección de arte y los flujos.",
        duration: "1–2 semanas",
      },
      {
        n: "02",
        title: "Prototipo Cinemático",
        desc: "Un prototipo navegable con las animaciones e interacciones reales.",
        duration: "1 semana",
      },
      {
        n: "03",
        title: "Ingeniería & IA",
        desc: "Código de producción, integraciones, IA y rendimiento.",
        duration: "2–5 semanas",
      },
      {
        n: "04",
        title: "Lanzamiento & Crecimiento",
        desc: "Deploy, analítica y optimización con tus campañas de Meta Ads.",
        duration: "Continuo",
      },
    ],
  },
  en: {
    headline: "From idea to launch, without friction.",
    intro:
      "A four-phase process built to move fast without dropping the bar. Every deliverable is navigable, measurable and yours.",
    durationLabel: "duration",
    steps: [
      {
        n: "01",
        title: "Strategy & Design",
        desc: "We understand the business and design the art direction and flows.",
        duration: "1–2 weeks",
      },
      {
        n: "02",
        title: "Cinematic Prototype",
        desc: "A navigable prototype with the real animations and interactions.",
        duration: "1 week",
      },
      {
        n: "03",
        title: "Engineering & AI",
        desc: "Production code, integrations, AI and performance.",
        duration: "2–5 weeks",
      },
      {
        n: "04",
        title: "Launch & Growth",
        desc: "Deploy, analytics and optimization with your Meta Ads campaigns.",
        duration: "Ongoing",
      },
    ],
  },
} as const;

const ICONS = [Compass, Clapperboard, Cpu, Rocket];

export default function Process() {
  const { lang } = useLang();
  const t = COPY[lang];

  const gridRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(gridRef, { once: true, amount: 0.3 });

  return (
    <Section
      id="proceso"
      eyebrow={lang === "es" ? "Cómo trabajamos" : "How we work"}
      index="03"
    >
      {/* Ambient glow */}
      <div
        className="halo pointer-events-none"
        style={{
          top: "-6rem",
          left: "20%",
          width: "40rem",
          height: "24rem",
          background:
            "radial-gradient(closest-side, rgba(201,169,106,0.10), transparent 70%)",
        }}
      />

      {/* Header */}
      <div className="relative max-w-3xl">
        <MaskText
          as="h2"
          text={t.headline}
          className="display text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] text-pearl"
        />
        <Reveal delay={0.15} y={20}>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-mist md:text-lg">
            {t.intro}
          </p>
        </Reveal>
      </div>

      {/* Timeline */}
      <div ref={gridRef} className="relative mt-16 md:mt-24">
        {/* Connecting line — horizontal on md+, runs through the badges (top-7 ≈ badge center) */}
        <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px md:block">
          <div className="relative h-full w-full">
            <div className="absolute inset-0 bg-line/40" />
            <motion.div
              className="absolute inset-y-0 left-0 origin-left"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(201,169,106,0.55) 12%, rgba(224,193,129,0.9) 50%, rgba(201,169,106,0.55) 88%, transparent)",
                width: "100%",
              }}
              initial={{ scaleX: 0 }}
              animate={lineInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            />
          </div>
        </div>

        {/* Connecting line — vertical on mobile, runs down the left through badge centers (left-7) */}
        <div className="pointer-events-none absolute bottom-7 left-7 top-7 w-px md:hidden">
          <div className="absolute inset-0 bg-line/40" />
          <motion.div
            className="absolute inset-x-0 top-0 origin-top"
            style={{
              background:
                "linear-gradient(180deg, transparent, rgba(224,193,129,0.85) 50%, transparent)",
              height: "100%",
            }}
            initial={{ scaleY: 0 }}
            animate={lineInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          />
        </div>

        <ol className="relative grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
          {t.steps.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <Step
                key={step.n}
                step={step}
                Icon={Icon}
                index={i}
                durationLabel={t.durationLabel}
              />
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

function Step({
  step,
  Icon,
  index,
  durationLabel,
}: {
  step: { n: string; title: string; desc: string; duration: string };
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  index: number;
  durationLabel: string;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const delay = 0.25 + index * 0.16;

  return (
    <motion.li
      ref={ref}
      className="group relative flex gap-6 pl-0 md:block md:gap-0 md:pl-0"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Number badge — circular, gold border + glow, scale-in */}
      <div className="relative shrink-0">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={
            inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
          }
          transition={{
            duration: 0.6,
            delay: delay + 0.1,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-gold/45 bg-obsidian font-mono text-sm tracking-widest text-gold transition-all duration-500 group-hover:border-gold/80"
          style={{ boxShadow: "0 0 0 6px rgba(6,7,10,1), 0 0 28px rgba(201,169,106,0.18)" }}
        >
          <span className="transition-opacity duration-300 group-hover:opacity-0">
            {step.n}
          </span>
          <Icon className="absolute h-5 w-5 text-gold-bright opacity-0 transition-opacity duration-300 group-hover:opacity-100" strokeWidth={1.4} />
          {/* soft inner halo */}
          <span
            className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ boxShadow: "inset 0 0 18px rgba(201,169,106,0.25)" }}
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="min-w-0 pb-2 md:mt-8 md:pb-0">
        <h3 className="font-serif text-xl font-light leading-snug text-pearl md:text-2xl">
          {step.title}
        </h3>
        <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-mist">
          {step.desc}
        </p>

        {/* duración chip */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 transition-colors duration-300 group-hover:border-gold/40">
          <span className="pulse-dot" />
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-faint">
            {durationLabel}
          </span>
          <span className="font-mono text-[0.7rem] tracking-wide text-gold">
            {step.duration}
          </span>
        </div>
      </div>
    </motion.li>
  );
}
