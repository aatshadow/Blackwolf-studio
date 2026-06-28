"use client";

import { useState, type ElementType } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MaskText from "@/components/ui/MaskText";
import Modal from "@/components/ui/Modal";
import VideoPlayer from "@/components/ui/VideoPlayer";
import { APPS, type App } from "@/lib/projects";
import { useLang } from "@/lib/lang";

const COPY = {
  es: {
    eyebrow: "Nuestras aplicaciones",
    headline: "Software real, en producción.",
    intro:
      "No son maquetas: son plataformas que diseñamos, construimos y mantenemos, funcionando hoy para nuestros clientes y para nosotros. Entra y pruébalas.",
    visit: "Ver app en vivo",
    live: "Live",
    soon: "Próximamente",
    watch: "Ver vídeo",
  },
  en: {
    eyebrow: "Our applications",
    headline: "Real software, in production.",
    intro:
      "These aren't mockups: they're platforms we designed, built and maintain — live today for our clients and for us. Step in and try them.",
    visit: "Visit live app",
    live: "Live",
    soon: "Coming soon",
    watch: "Watch video",
  },
} as const;

export default function Apps() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [video, setVideo] = useState<string | null>(null);

  return (
    <Section id="trabajo" eyebrow={t.eyebrow} index="01">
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

      <div className="mt-14 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-2 md:gap-5">
        {APPS.map((app, i) => (
          <Reveal key={app.name} delay={0.08 * i} y={32}>
            <AppCard app={app} lang={lang} t={t} onPlay={() => app.video && setVideo(app.video)} />
          </Reveal>
        ))}
      </div>

      <Modal open={video !== null} onClose={() => setVideo(null)}>
        <div className="p-3 md:p-4">{video && <VideoPlayer src={video} />}</div>
      </Modal>
    </Section>
  );
}

function AppCard({
  app,
  lang,
  t,
  onPlay,
}: {
  app: App;
  lang: "es" | "en";
  t: (typeof COPY)[keyof typeof COPY];
  onPlay: () => void;
}) {
  const [hover, setHover] = useState(false);
  const accent = app.accent;
  const live = Boolean(app.url);

  // Clickable link when live; static div (no redirect) when coming soon.
  const Tag: ElementType = live ? motion.a : motion.div;
  const linkProps = live
    ? { href: app.url, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Tag
      {...linkProps}
      onHoverStart={() => live && setHover(true)}
      onHoverEnd={() => setHover(false)}
      animate={{
        y: hover ? -6 : 0,
        borderColor: hover ? `${accent}80` : "rgba(201,169,106,0.10)",
        boxShadow: hover
          ? `0 28px 70px -28px ${accent}55, 0 0 0 1px ${accent}22`
          : "0 0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className={`group relative flex h-full min-h-[18rem] flex-col overflow-hidden rounded-2xl border bg-ink p-7 md:p-9 ${
        live ? "" : "cursor-default"
      }`}
    >
      {/* accent corner glow on hover */}
      <motion.div
        aria-hidden
        className="halo pointer-events-none"
        style={{
          top: "-30%",
          right: "-20%",
          width: "60%",
          height: "70%",
          background: `radial-gradient(circle, ${accent}26, transparent 70%)`,
        }}
        animate={{ opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* top: category + live/soon badge */}
      <div className="relative flex items-center justify-between gap-3">
        <span className="eyebrow" style={{ color: accent }}>
          {app.category[lang]}
        </span>
        <span className="flex shrink-0 items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={
              live
                ? { background: accent, boxShadow: `0 0 8px ${accent}` }
                : { background: "transparent", border: `1px solid ${accent}80` }
            }
          />
          {live ? t.live : t.soon}
        </span>
      </div>

      {/* name */}
      <h3 className="relative mt-6 font-serif text-[clamp(1.7rem,3vw,2.4rem)] font-light leading-[1.05] tracking-tight text-pearl">
        {app.name}
      </h3>

      <p className="relative mt-3 max-w-md text-sm leading-relaxed text-mist">
        {app.desc[lang]}
      </p>

      {/* stack chips */}
      <div className="relative mt-5 flex flex-wrap gap-2">
        {app.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border px-3 py-1 font-mono text-[0.62rem] text-mist"
            style={{ borderColor: `${accent}33` }}
          >
            {s}
          </span>
        ))}
      </div>

      {/* footer: visit cta (live) or coming-soon note */}
      <div className="relative mt-auto flex items-center justify-between gap-3 pt-7">
        <span className="flex items-center gap-3">
          <span className="font-mono text-[0.66rem] text-faint">
            {live ? app.host : t.soon}
          </span>
          {app.video && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onPlay();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  onPlay();
                }
              }}
              className="flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.7rem] font-medium transition-colors"
              style={{ borderColor: `${accent}50`, color: accent }}
            >
              <Play size={11} /> {t.watch}
            </span>
          )}
        </span>
        {live ? (
          <span
            className="flex items-center gap-1.5 text-sm font-medium transition-colors"
            style={{ color: hover ? accent : "var(--color-pearl, #f4ecd8)" }}
          >
            {t.visit}
            <motion.span
              animate={{ x: hover ? 3 : 0, y: hover ? -3 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ArrowUpRight size={16} />
            </motion.span>
          </span>
        ) : null}
      </div>

      {/* bottom accent rule revealing on hover */}
      <motion.span
        className="absolute bottom-0 left-0 h-px w-full origin-left"
        style={{
          background: `linear-gradient(90deg, ${accent}, ${accent}00)`,
        }}
        animate={{ scaleX: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </Tag>
  );
}
