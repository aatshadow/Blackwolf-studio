"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, ExternalLink } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MaskText from "@/components/ui/MaskText";
import Modal from "@/components/ui/Modal";
import { WEB_PACKS, webStatusLabel, webStatusColor, type WebPack } from "@/lib/webs";
import { useLang } from "@/lib/lang";

const COPY = {
  es: { eyebrow: "Trabajo seleccionado", headline: "Webs & funnels en producción.", pages: "páginas", open: "Ver páginas", visit: "Visitar" },
  en: { eyebrow: "Selected work", headline: "Websites & funnels in production.", pages: "pages", open: "View pages", visit: "Visit" },
} as const;

export default function WebsGrid() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const active = openIdx !== null ? WEB_PACKS[openIdx] : null;

  return (
    <Section id="contenido" eyebrow={t.eyebrow} index="01">
      <div className="max-w-3xl">
        <MaskText as="h2" text={t.headline} className="display text-[clamp(2rem,5vw,3.6rem)] text-pearl" />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
        {WEB_PACKS.map((p, i) => (
          <Reveal key={p.id} delay={0.07 * i} y={32}>
            <PackCard pack={p} lang={lang} t={t} onOpen={() => setOpenIdx(i)} />
          </Reveal>
        ))}
      </div>

      <Modal open={openIdx !== null} onClose={() => setOpenIdx(null)} accent={active?.accent ?? "#c9a96a"}>
        {active && (
          <div className="p-6 md:p-8">
            <span className="eyebrow" style={{ color: active.accent }}>{active.category[lang]}</span>
            <h3 className="mt-2 font-serif text-2xl font-light tracking-tight text-pearl md:text-3xl">{active.name}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-mist">{active.desc[lang]}</p>

            <ul className="mt-6 divide-y divide-line/60 border-y border-line/60">
              {active.links.map((l, i) => (
                <li key={i} className="flex items-center justify-between gap-3 py-3">
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: webStatusColor(l.status), boxShadow: l.status === "live" ? `0 0 8px ${webStatusColor(l.status)}` : "none" }}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm text-pearl">{l.label[lang]}</span>
                      <span className="block font-mono text-[0.58rem] uppercase tracking-wide text-faint">
                        {webStatusLabel(l.status, lang)}
                      </span>
                    </span>
                  </span>
                  {l.url ? (
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex shrink-0 items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs text-mist transition-colors hover:border-gold/50 hover:text-gold"
                    >
                      {t.visit} <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="shrink-0 font-mono text-[0.58rem] uppercase tracking-wide text-faint">—</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </Section>
  );
}

function PackCard({
  pack,
  lang,
  t,
  onOpen,
}: {
  pack: WebPack;
  lang: "es" | "en";
  t: (typeof COPY)[keyof typeof COPY];
  onOpen: () => void;
}) {
  const [hover, setHover] = useState(false);
  const accent = pack.accent;

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      animate={{
        y: hover ? -6 : 0,
        borderColor: hover ? `${accent}66` : "rgba(201,169,106,0.10)",
        boxShadow: hover ? `0 28px 70px -28px ${accent}55, 0 0 0 1px ${accent}1f` : "0 0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className="group relative flex h-full min-h-[17rem] cursor-pointer flex-col overflow-hidden rounded-2xl border bg-ink p-7 text-left md:p-8"
    >
      <motion.div
        aria-hidden
        className="halo pointer-events-none"
        style={{ top: "-30%", right: "-20%", width: "60%", height: "70%", background: `radial-gradient(circle, ${accent}26, transparent 70%)` }}
        animate={{ opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      <div className="relative flex items-center justify-between gap-3">
        <motion.div
          animate={{ backgroundColor: hover ? `${accent}1f` : "rgba(26,30,39,0.6)", borderColor: hover ? `${accent}66` : "rgba(201,169,106,0.16)" }}
          className="flex h-11 w-11 items-center justify-center rounded-xl border"
        >
          <Layers className="h-5 w-5" strokeWidth={1.5} style={{ color: hover ? accent : "var(--color-gold)" }} />
        </motion.div>
        <span className="flex shrink-0 items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-faint">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: webStatusColor(pack.status), boxShadow: pack.status === "live" ? `0 0 8px ${webStatusColor(pack.status)}` : "none" }} />
          {webStatusLabel(pack.status, lang)}
        </span>
      </div>

      <span className="eyebrow mt-6" style={{ color: accent }}>{pack.category[lang]}</span>
      <h3 className="mt-2 font-serif text-2xl font-light leading-tight text-pearl">{pack.name}</h3>
      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-mist">{pack.desc[lang]}</p>

      <div className="relative mt-auto flex items-center justify-between gap-3 pt-7">
        <span className="font-mono text-[0.66rem] text-faint">
          {pack.links.length}{" "}
          {pack.links.length === 1 ? (lang === "es" ? "página" : "page") : t.pages}
        </span>
        <span className="flex items-center gap-1.5 text-sm font-medium" style={{ color: hover ? accent : "var(--color-pearl)" }}>
          {t.open}
          <motion.span animate={{ x: hover ? 3 : 0, y: hover ? -3 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <ArrowUpRight size={15} />
          </motion.span>
        </span>
      </div>

      <motion.span
        className="absolute bottom-0 left-0 h-px w-full origin-left"
        style={{ background: `linear-gradient(90deg, ${accent}, ${accent}00)` }}
        animate={{ scaleX: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.button>
  );
}
