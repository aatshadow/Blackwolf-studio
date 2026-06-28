"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionTemplate,
  type MotionValue,
} from "framer-motion";
import { SHOWCASE, projectText, type Project } from "@/lib/projects";
import { useLang, type Lang } from "@/lib/lang";

/** Stylized faux product window painted in the project's own palette. */
function DeviceMock({ p }: { p: Project }) {
  const { accent, accent2, ink, bg } = p.palette;
  return (
    <div
      className="relative flex w-full flex-col overflow-hidden rounded-2xl border"
      style={{
        borderColor: `${accent}33`,
        background: `radial-gradient(120% 120% at 80% 0%, ${accent}22, transparent 55%), linear-gradient(160deg, ${bg}, #04050a)`,
        boxShadow: `0 40px 120px -40px ${accent}55, inset 0 1px 0 ${accent}22`,
      }}
    >
      {/* top bar */}
      <div className="flex items-center gap-1.5 border-b px-4 py-3" style={{ borderColor: `${accent}1f` }}>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent2 }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: `${ink}55` }} />
        <span className="ml-3 font-mono text-[0.6rem]" style={{ color: `${ink}88` }}>
          {p.id}.blackwolf.studio
        </span>
      </div>

      {p.image ? (
        /* real screenshot */
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16 / 10" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        /* faux content fallback */
        <div className="grid grid-cols-3 content-center gap-3 p-5" style={{ aspectRatio: "16 / 10" }}>
          <div className="col-span-2 space-y-3">
            <div className="h-7 w-3/4 rounded-md" style={{ background: `linear-gradient(90deg, ${accent}, ${accent2})` }} />
            <div className="h-3 w-full rounded" style={{ background: `${ink}22` }} />
            <div className="h-3 w-5/6 rounded" style={{ background: `${ink}1a` }} />
            <div className="mt-4 flex gap-2">
              <div className="h-8 w-24 rounded-full" style={{ background: accent }} />
              <div className="h-8 w-20 rounded-full border" style={{ borderColor: `${accent}55` }} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg border p-2" style={{ borderColor: `${accent}22` }}>
                  <div className="h-2 w-8 rounded" style={{ background: `${accent}88` }} />
                  <div className="mt-1.5 h-4 w-10 rounded" style={{ background: `${ink}33` }} />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <div className="aspect-square rounded-xl" style={{ background: `radial-gradient(circle at 30% 30%, ${accent}, ${accent2}66, transparent)` }} />
            <div className="h-2.5 w-full rounded" style={{ background: `${ink}22` }} />
            <div className="h-2.5 w-2/3 rounded" style={{ background: `${ink}18` }} />
            <div className="mt-2 h-12 rounded-lg" style={{ background: `linear-gradient(135deg, ${accent2}55, transparent)` }} />
          </div>
        </div>
      )}
      {/* glow sweep */}
      <div
        className="pointer-events-none absolute -inset-x-10 bottom-0 h-24"
        style={{ background: `linear-gradient(0deg, ${accent}33, transparent)` }}
      />
    </div>
  );
}

function Panel({ p, lang }: { p: Project; lang: Lang }) {
  const t = projectText(p, lang);
  const { accent, ink } = p.palette;
  return (
    <div className="flex h-screen w-screen shrink-0 items-center px-6 md:px-16">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* text */}
        <div className="order-2 md:order-1">
          <div className="mb-5 flex items-center gap-4">
            <span className="font-serif text-5xl font-light" style={{ color: `${accent}` }}>
              {p.index}
            </span>
            <span className="eyebrow" style={{ color: accent }}>
              {t.category}
            </span>
          </div>
          <h3 className="display text-[clamp(2rem,5vw,3.6rem)]" style={{ color: ink }}>
            {p.name}
          </h3>
          <p className="mt-5 max-w-md text-base leading-relaxed" style={{ color: `${ink}cc` }}>
            {t.tagline}
          </p>
          <ul className="mt-7 space-y-3">
            {t.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-sm" style={{ color: `${ink}aa` }}>
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border px-3 py-1 font-mono text-[0.65rem]"
                style={{ borderColor: `${accent}40`, color: `${ink}aa` }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        {/* device */}
        <motion.div
          className="order-1 md:order-2"
          initial={{ opacity: 0, y: 30, rotate: -1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <DeviceMock p={p} />
        </motion.div>
      </div>
    </div>
  );
}

export default function Showcase() {
  const { lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const n = SHOWCASE.length;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Spring-smooth the raw scroll progress so the horizontal travel glides
  // instead of tracking the wheel 1:1 (which reads as stiff/steppy).
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const travel = ((n - 1) / n) * 100;
  const xPct = useTransform(smooth, [0, 1], [0, -travel]);
  const x = useMotionTemplate`${xPct}%`;

  const stops = SHOWCASE.map((_, i) => i / (n - 1));
  const bg = useTransform(smooth, stops, SHOWCASE.map((p) => p.palette.bg)) as MotionValue<string>;
  const haloColor = useTransform(smooth, stops, SHOWCASE.map((p) => p.palette.accent)) as MotionValue<string>;
  const progressPct = useTransform(smooth, [0, 1], [0, 100]);
  const progress = useMotionTemplate`${progressPct}%`;

  return (
    <section id="trabajo" ref={ref} style={{ height: `${n * 90}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ background: bg }} />
        <motion.div
          className="halo"
          style={{ top: "20%", left: "30%", width: 600, height: 600, background: haloColor, opacity: 0.22 }}
        />

        {/* header overlay */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 pt-28 md:px-16">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-white/40" />
            <span className="eyebrow text-white/70">
              {lang === "es" ? "Trabajo seleccionado" : "Selected work"}
            </span>
          </div>
          <span className="font-mono text-xs text-white/50">
            {lang === "es" ? "Desliza" : "Scroll"} ↓
          </span>
        </div>

        {/* track */}
        <motion.div style={{ x, willChange: "transform" }} className="relative z-10 flex h-full">
          {SHOWCASE.map((p) => (
            <Panel key={p.id} p={p} lang={lang} />
          ))}
        </motion.div>

        {/* progress */}
        <div className="absolute bottom-8 left-1/2 z-20 h-px w-40 -translate-x-1/2 overflow-hidden bg-white/15">
          <motion.div className="h-full bg-white/80" style={{ width: progress }} />
        </div>
      </div>
    </section>
  );
}
