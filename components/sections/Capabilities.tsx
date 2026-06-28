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
import Counter from "@/components/ui/Counter";
import { useLang } from "@/lib/lang";

type Capability = {
  icon: LucideIcon;
  count: number;
  /** per-card accent (muted luxe palette) */
  accent: string;
  /** Tailwind span classes — tuned to tile 12 cells over 4 rows with no gaps */
  span: string;
};

const ITEMS: Capability[] = [
  { icon: Hotel, count: 6, accent: "#E0C181", span: "md:col-span-2 md:row-span-2" },
  { icon: LayoutDashboard, count: 11, accent: "#7FA9E6", span: "md:col-span-1" },
  { icon: BrainCircuit, count: 8, accent: "#37C8E0", span: "md:col-span-1" },
  { icon: TrendingUp, count: 14, accent: "#5FD3A0", span: "md:col-span-2" },
  { icon: CandlestickChart, count: 4, accent: "#E0B24E", span: "md:col-span-1" },
  { icon: Clapperboard, count: 9, accent: "#B79CE8", span: "md:col-span-1" },
  { icon: Boxes, count: 3, accent: "#E08A6B", span: "md:col-span-2" },
];

const COPY = {
  es: {
    eyebrow: "Qué hacemos",
    headline: "Una sola firma. Siete maneras de impresionar.",
    intro:
      "Tu socio de consultoría tecnológica: diseñamos y construimos apps, webs y plataformas a medida — desde la estrategia hasta el último pixel. Lo que tu negocio necesite, con acabado de cine.",
    unit: "proyectos",
    cards: [
      { title: "Webs de lujo & hospitality", desc: "Sitios cinemáticos que venden estancias y experiencias." },
      { title: "Plataformas SaaS & Business OS", desc: "CRM, pipelines, analítica y multi-tenant, listos para escalar." },
      { title: "Apps & agentes con IA", desc: "Voz, streaming, memoria y agentes autónomos de verdad." },
      { title: "Funnels que convierten", desc: "Advertorials, VSL y checkouts optimizados para Meta Ads." },
      { title: "Trading & fintech", desc: "Terminales en tiempo real, curvas de equity, motores de estrategia." },
      { title: "Webs corporativas cinemáticas", desc: "Intros por escenas, héroes en vídeo, narrativa de marca." },
      { title: "Experiencias 3D", desc: "Three.js, R3F y postprocessing: lo que parece imposible." },
    ],
  },
  en: {
    eyebrow: "What we do",
    headline: "One studio. Seven ways to stun.",
    intro:
      "Your technology consulting partner: we design and build custom apps, websites and platforms — from strategy to the last pixel. Whatever your business needs, with a cinematic finish.",
    unit: "projects",
    cards: [
      { title: "Luxury & hospitality sites", desc: "Cinematic sites that sell stays and experiences." },
      { title: "SaaS & business OS", desc: "CRM, pipelines, analytics and multi-tenant, ready to scale." },
      { title: "AI apps & agents", desc: "Voice, streaming, memory and truly autonomous agents." },
      { title: "High-converting funnels", desc: "Advertorials, VSL and checkouts optimized for Meta Ads." },
      { title: "Trading & fintech", desc: "Real-time terminals, equity curves, strategy engines." },
      { title: "Cinematic corporate sites", desc: "Scene-based intros, video heroes, brand narrative." },
      { title: "3D & WebGL experiences", desc: "Three.js, R3F and postprocessing: what looks impossible." },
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

      <div className="mt-14 grid auto-rows-[minmax(12.5rem,1fr)] grid-cols-1 gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
        {ITEMS.map((item, i) => (
          <Reveal key={i} delay={0.07 * i} y={32} className={item.span}>
            <CapabilityCard
              icon={item.icon}
              index={String(i + 1).padStart(2, "0")}
              title={t.cards[i].title}
              desc={t.cards[i].desc}
              count={item.count}
              unit={t.unit}
              accent={item.accent}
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
  index,
  title,
  desc,
  count,
  unit,
  accent,
  featured,
}: {
  icon: LucideIcon;
  index: string;
  title: string;
  desc: string;
  count: number;
  unit: string;
  accent: string;
  featured?: boolean;
}) {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      animate={{
        y: hover ? -6 : 0,
        borderColor: hover ? `${accent}66` : "rgba(201,169,106,0.10)",
        boxShadow: hover
          ? `0 28px 70px -28px ${accent}55, 0 0 0 1px ${accent}1f`
          : "0 0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 md:p-8 ${
        featured ? "bg-graphite" : "bg-ink"
      }`}
    >
      {/* ambient accent glow on hover */}
      <motion.div
        aria-hidden
        className="halo pointer-events-none"
        style={{
          top: "-30%",
          right: "-20%",
          width: "65%",
          height: "70%",
          background: `radial-gradient(circle, ${accent}26, transparent 70%)`,
        }}
        animate={{ opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* top row: index + icon tile */}
      <div className="relative flex items-start justify-between">
        <span className="font-mono text-xs tracking-[0.2em] text-faint">{index}</span>
        <motion.div
          animate={{
            backgroundColor: hover ? `${accent}1f` : "rgba(26,30,39,0.6)",
            borderColor: hover ? `${accent}66` : "rgba(201,169,106,0.16)",
          }}
          className="flex h-12 w-12 items-center justify-center rounded-xl border"
        >
          <Icon
            className="h-5 w-5 transition-colors duration-300"
            strokeWidth={1.5}
            style={{ color: hover ? accent : "var(--color-gold)" }}
          />
        </motion.div>
      </div>

      {/* title + desc */}
      <div className={`relative ${featured ? "mt-auto pt-12" : "mt-7"}`}>
        <h3
          className={`font-serif font-light tracking-tight text-pearl ${
            featured ? "text-[clamp(1.7rem,2.8vw,2.4rem)] leading-[1.05]" : "text-xl"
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

      {/* footer: animated count stat */}
      <div className="relative mt-6 flex items-end justify-between border-t border-line/60 pt-5">
        <div className="flex items-baseline gap-2">
          <span
            className={`font-serif font-light leading-none ${
              featured ? "text-4xl" : "text-3xl"
            }`}
            style={{ color: accent }}
          >
            <Counter to={count} duration={1.6} />
          </span>
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-faint">
            {unit}
          </span>
        </div>

        {/* relative-volume tick that fills on hover */}
        <div className="relative h-1 w-16 overflow-hidden rounded-full bg-smoke/70">
          <motion.span
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ background: accent, width: `${Math.min(100, (count / 14) * 100)}%` }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: hover ? 1 : 0.45, opacity: hover ? 1 : 0.6 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* bottom accent rule revealing on hover */}
      <motion.span
        className="absolute bottom-0 left-0 h-px w-full origin-left"
        style={{ background: `linear-gradient(90deg, ${accent}, ${accent}00)` }}
        animate={{ scaleX: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
}
