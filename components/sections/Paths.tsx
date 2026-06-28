"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { AppWindow, Globe, ArrowUpRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MaskText from "@/components/ui/MaskText";
import { useLang } from "@/lib/lang";

const COPY = {
  es: {
    eyebrow: "Qué construimos",
    headline: "¿Una app o una web?",
    intro: "Elige el camino y mira ejemplos reales en producción. Sea lo que sea, lo construimos a medida.",
    cards: [
      {
        href: "/apps",
        icon: AppWindow,
        accent: "#37C8E0",
        title: "Apps & plataformas",
        desc: "SaaS, CRMs, herramientas con IA, dashboards y apps a medida.",
        tag: "Ver apps",
      },
      {
        href: "/webs",
        icon: Globe,
        accent: "#E0C181",
        title: "Webs & landings",
        desc: "Webs de lujo, hospitality, corporativas y funnels que convierten.",
        tag: "Ver webs",
      },
    ],
    aboutLabel: "Conoce el estudio",
  },
  en: {
    eyebrow: "What we build",
    headline: "An app or a website?",
    intro: "Pick a path and see real work in production. Whatever it is, we build it custom.",
    cards: [
      {
        href: "/apps",
        icon: AppWindow,
        accent: "#37C8E0",
        title: "Apps & platforms",
        desc: "SaaS, CRMs, AI tools, dashboards and custom apps.",
        tag: "See apps",
      },
      {
        href: "/webs",
        icon: Globe,
        accent: "#E0C181",
        title: "Websites & landings",
        desc: "Luxury, hospitality, corporate sites and high-converting funnels.",
        tag: "See webs",
      },
    ],
    aboutLabel: "Meet the studio",
  },
} as const;

export default function Paths() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <Section id="contenido" eyebrow={t.eyebrow} index="01">
      <div className="max-w-3xl">
        <MaskText as="h2" text={t.headline} className="display text-[clamp(2.2rem,5.5vw,4rem)] text-pearl" />
        <Reveal delay={0.15} y={20}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist md:text-lg">{t.intro}</p>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
        {t.cards.map((c, i) => (
          <Reveal key={c.href} delay={0.1 * i} y={32}>
            <PathCard {...c} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-8 flex justify-center">
        <Link
          href="/about"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-bright"
        >
          {t.aboutLabel}
          <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>
    </Section>
  );
}

function PathCard({
  href,
  icon: Icon,
  accent,
  title,
  desc,
  tag,
}: {
  href: string;
  icon: typeof AppWindow;
  accent: string;
  title: string;
  desc: string;
  tag: string;
}) {
  const [hover, setHover] = useState(false);
  return (
    <Link href={href}>
      <motion.div
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        animate={{
          y: hover ? -6 : 0,
          borderColor: hover ? `${accent}66` : "rgba(201,169,106,0.10)",
          boxShadow: hover ? `0 28px 70px -28px ${accent}55, 0 0 0 1px ${accent}1f` : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="group relative flex h-full min-h-[15rem] flex-col overflow-hidden rounded-2xl border bg-ink p-8 md:p-10"
      >
        <motion.div
          aria-hidden
          className="halo pointer-events-none"
          style={{ top: "-30%", right: "-20%", width: "60%", height: "70%", background: `radial-gradient(circle, ${accent}26, transparent 70%)` }}
          animate={{ opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
        <motion.div
          animate={{ backgroundColor: hover ? `${accent}1f` : "rgba(26,30,39,0.6)", borderColor: hover ? `${accent}66` : "rgba(201,169,106,0.16)" }}
          className="flex h-12 w-12 items-center justify-center rounded-xl border"
        >
          <Icon className="h-5 w-5" strokeWidth={1.5} style={{ color: hover ? accent : "var(--color-gold)" }} />
        </motion.div>

        <h3 className="relative mt-6 font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-[1.05] tracking-tight text-pearl">
          {title}
        </h3>
        <p className="relative mt-3 max-w-sm text-sm leading-relaxed text-mist">{desc}</p>

        <div className="relative mt-auto flex items-center gap-1.5 pt-7 text-sm font-medium" style={{ color: hover ? accent : "var(--color-pearl)" }}>
          {tag}
          <motion.span animate={{ x: hover ? 3 : 0, y: hover ? -3 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <ArrowUpRight size={16} />
          </motion.span>
        </div>

        <motion.span
          className="absolute bottom-0 left-0 h-px w-full origin-left"
          style={{ background: `linear-gradient(90deg, ${accent}, ${accent}00)` }}
          animate={{ scaleX: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </Link>
  );
}
