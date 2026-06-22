"use client";

import { motion } from "framer-motion";
import Counter from "@/components/ui/Counter";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/lang";

type Stat = {
  to: number;
  suffix?: string;
  zero?: boolean;
  label: string;
};

const COPY = {
  es: {
    stats: [
      { to: 35, label: "Productos digitales lanzados" },
      { to: 7, label: "Verticales dominadas" },
      { to: 100, suffix: "%", label: "Diseño y código in-house" },
      { to: 0, zero: true, label: "Plantillas usadas" },
    ] as Stat[],
  },
  en: {
    stats: [
      { to: 35, label: "Digital products shipped" },
      { to: 7, label: "Verticals mastered" },
      { to: 100, suffix: "%", label: "In-house design & code" },
      { to: 0, zero: true, label: "Templates used" },
    ] as Stat[],
  },
};

const KEYWORDS = [
  "Next.js",
  "React",
  "Three.js / R3F",
  "Framer Motion",
  "GSAP",
  "Supabase",
  "IA / Claude",
  "Tailwind v4",
  "SaaS",
  "Funnels",
  "3D",
  "Hospitality",
  "Trading",
  "Dashboards",
  "Meta Ads",
];

function KeywordRail({ items }: { items: string[] }) {
  return (
    <>
      {items.map((kw) => (
        <span key={kw} className="flex shrink-0 items-center gap-12">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mist whitespace-nowrap">
            {kw}
          </span>
          <span className="h-1 w-1 rounded-full bg-gold/60" aria-hidden />
        </span>
      ))}
    </>
  );
}

export default function ProofBand() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="relative w-full border-y border-line bg-ink py-16 md:py-20">
      {/* faint top glow */}
      <div
        className="halo pointer-events-none"
        style={{
          top: "-30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: "120%",
          background:
            "radial-gradient(closest-side, rgba(201,169,106,0.10), transparent 70%)",
        }}
        aria-hidden
      />

      {/* STAT TILES */}
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {t.stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.12}
              y={24}
              className={[
                "relative px-5 py-6 md:px-8 md:py-4",
                // gold vertical hairline between tiles
                i > 0 ? "lg:before:absolute lg:before:left-0 lg:before:top-1/2 lg:before:h-14 lg:before:w-px lg:before:-translate-y-1/2 lg:before:bg-gradient-to-b lg:before:from-transparent lg:before:via-gold/35 lg:before:to-transparent" : "",
                // mobile: hairline on the right column items / between rows
                i % 2 === 1
                  ? "before:absolute before:left-0 before:top-1/2 before:h-12 before:w-px before:-translate-y-1/2 before:bg-gradient-to-b before:from-transparent before:via-gold/30 before:to-transparent lg:before:via-gold/35"
                  : "",
              ].join(" ")}
            >
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="display flex items-baseline gap-0.5 text-[clamp(2.4rem,5vw,4rem)] leading-none text-pearl">
                  {stat.zero ? (
                    <motion.span
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    >
                      0
                    </motion.span>
                  ) : (
                    <Counter to={stat.to} duration={2.2} />
                  )}
                  {stat.suffix && (
                    <span className="gold-foil">{stat.suffix}</span>
                  )}
                </div>
                <span className="mt-3 max-w-[16ch] font-mono text-[0.62rem] uppercase tracking-[0.22em] text-mist">
                  {stat.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* MARQUEE RAILS */}
      <div className="relative mt-12 md:mt-16">
        <div className="border-t border-line py-3.5">
          <Marquee speed={48}>
            <KeywordRail items={KEYWORDS} />
          </Marquee>
        </div>
        <div className="border-t border-b border-line py-3.5">
          <Marquee speed={56} reverse>
            <KeywordRail items={[...KEYWORDS].reverse()} />
          </Marquee>
        </div>

        {/* edge fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent md:w-40"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent md:w-40"
          aria-hidden
        />
      </div>
    </section>
  );
}
