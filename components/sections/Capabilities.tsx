"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Hotel,
  LayoutDashboard,
  BrainCircuit,
  TrendingUp,
  CandlestickChart,
  Clapperboard,
  Boxes,
  type LucideIcon,
} from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MaskText from "@/components/ui/MaskText";
import { useLang } from "@/lib/lang";

type Capability = {
  icon: LucideIcon;
  count: string;
  /** Tailwind span classes that give the bento its rhythm */
  span: string;
};

const ITEMS: Capability[] = [
  { icon: Hotel, count: "06", span: "md:col-span-2 md:row-span-2" },
  { icon: LayoutDashboard, count: "11", span: "md:col-span-1" },
  { icon: BrainCircuit, count: "08", span: "md:col-span-1" },
  { icon: TrendingUp, count: "14", span: "md:col-span-2" },
  { icon: CandlestickChart, count: "04", span: "md:col-span-1" },
  { icon: Clapperboard, count: "09", span: "md:col-span-1" },
  { icon: Boxes, count: "03", span: "md:col-span-1" },
];

const COPY = {
  es: {
    eyebrow: "Qué hacemos",
    headline: "Una sola firma. Siete maneras de impresionar.",
    intro:
      "No somos una agencia generalista. Somos un estudio que diseña y construye productos digitales con acabado de cine — desde la primera escena hasta el último pixel.",
    unit: "proyectos",
    cards: [
      {
        title: "Webs de lujo & hospitality",
        desc: "Sitios cinemáticos que venden estancias y experiencias.",
      },
      {
        title: "Plataformas SaaS & Business OS",
        desc: "CRM, pipelines, analítica y multi-tenant, listos para escalar.",
      },
      {
        title: "Apps & agentes con IA",
        desc: "Voz, streaming, memoria y agentes autónomos de verdad.",
      },
      {
        title: "Funnels que convierten",
        desc: "Advertorials, VSL y checkouts optimizados para Meta Ads.",
      },
      {
        title: "Trading & fintech",
        desc: "Terminales en tiempo real, curvas de equity, motores de estrategia.",
      },
      {
        title: "Webs corporativas cinemáticas",
        desc: "Intros por escenas, héroes en vídeo, narrativa de marca.",
      },
      {
        title: "Experiencias 3D",
        desc: "Three.js, R3F y postprocessing: lo que parece imposible.",
      },
    ],
  },
  en: {
    eyebrow: "What we do",
    headline: "One studio. Seven ways to stun.",
    intro:
      "We're not a generalist agency. We're a studio that designs and builds digital products with a cinematic finish — from the first scene to the last pixel.",
    unit: "projects",
    cards: [
      {
        title: "Luxury & hospitality sites",
        desc: "Cinematic sites that sell stays and experiences.",
      },
      {
        title: "SaaS & business OS",
        desc: "CRM, pipelines, analytics and multi-tenant, ready to scale.",
      },
      {
        title: "AI apps & agents",
        desc: "Voice, streaming, memory and truly autonomous agents.",
      },
      {
        title: "High-converting funnels",
        desc: "Advertorials, VSL and checkouts optimized for Meta Ads.",
      },
      {
        title: "Trading & fintech",
        desc: "Real-time terminals, equity curves, strategy engines.",
      },
      {
        title: "Cinematic corporate sites",
        desc: "Scene-based intros, video heroes, brand narrative.",
      },
      {
        title: "3D & WebGL experiences",
        desc: "Three.js, R3F and postprocessing: what looks impossible.",
      },
    ],
  },
} as const;

export default function Capabilities() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <Section id="capacidades" eyebrow={t.eyebrow} index="02">
      <div className="max-w-4xl">
        <MaskText
          as="h2"
          text={t.headline}
          className="display text-[clamp(2.2rem,5.5vw,4rem)] text-pearl"
        />
        <Reveal delay={0.15} y={20}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
            {t.intro}
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid auto-rows-[minmax(13rem,auto)] grid-cols-1 gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
        {ITEMS.map((item, i) => (
          <Reveal
            key={i}
            delay={0.08 * i}
            y={32}
            className={item.span}
          >
            <CapabilityCard
              icon={item.icon}
              title={t.cards[i].title}
              desc={t.cards[i].desc}
              count={`${item.count} ${t.unit}`}
              featured={item.span.includes("row-span-2")}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function CapabilityCard({
  icon: Icon,
  title,
  desc,
  count,
  featured,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  count: string;
  featured?: boolean;
}) {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      animate={{
        y: hover ? -6 : 0,
        borderColor: hover ? "rgba(201,169,106,0.5)" : "rgba(201,169,106,0.10)",
        boxShadow: hover
          ? "0 24px 60px -24px rgba(201,169,106,0.28), 0 0 0 1px rgba(201,169,106,0.10)"
          : "0 0 0 0 rgba(201,169,106,0)",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-ink p-7 md:p-8 ${
        featured ? "bg-graphite" : ""
      }`}
    >
      {/* ambient corner glow on hover */}
      <motion.div
        aria-hidden
        className="halo pointer-events-none"
        style={{
          top: "-30%",
          right: "-20%",
          width: "60%",
          height: "70%",
          background:
            "radial-gradient(circle, rgba(201,169,106,0.16), transparent 70%)",
        }}
        animate={{ opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* icon tile */}
      <div className="relative">
        <motion.div
          animate={{
            borderColor: hover
              ? "rgba(201,169,106,0.4)"
              : "rgba(201,169,106,0.16)",
          }}
          className="flex h-12 w-12 items-center justify-center rounded-xl border bg-smoke/60"
        >
          <Icon
            className="h-5 w-5 text-gold transition-colors duration-300 group-hover:text-gold-bright"
            strokeWidth={1.5}
          />
        </motion.div>
      </div>

      <div className={`relative mt-6 ${featured ? "md:mt-auto md:pt-12" : ""}`}>
        <h3
          className={`font-serif font-light tracking-tight text-pearl ${
            featured
              ? "text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.05]"
              : "text-xl"
          }`}
        >
          {title}
        </h3>
        <p
          className={`mt-3 text-mist ${
            featured ? "max-w-md text-base leading-relaxed" : "text-sm leading-relaxed"
          }`}
        >
          {desc}
        </p>
      </div>

      {/* footer: count + revealing gold rule */}
      <div className="relative mt-6 flex items-center gap-4">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">
          {count}
        </span>
        <motion.span
          className="h-px flex-1 origin-left"
          style={{
            background:
              "linear-gradient(90deg, rgba(201,169,106,0.7), rgba(201,169,106,0))",
          }}
          animate={{ scaleX: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}
