"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import BookButton from "../ui/BookButton";
import { useLang } from "@/lib/lang";

const HeroScene = dynamic(() => import("../three/HeroScene"), { ssr: false });

const COPY = {
  es: {
    eyebrow: "Black Wolf Studio · Diseño + Desarrollo + IA",
    line1: "Construimos productos",
    line2: "digitales que parecen",
    accent: "de otro mundo.",
    sub: "Webs de lujo, plataformas SaaS y apps con IA para empresas que no se conforman con lo normal. Diseño cinemático, ingeniería real, conversión medible.",
    scroll: "Desliza para ver el trabajo",
    secondary: "Ver el trabajo",
  },
  en: {
    eyebrow: "Black Wolf Studio · Design + Development + AI",
    line1: "We build digital",
    line2: "products that look",
    accent: "out of this world.",
    sub: "Luxury websites, SaaS platforms and AI apps for companies that refuse the ordinary. Cinematic design, real engineering, measurable conversion.",
    scroll: "Scroll to see the work",
    secondary: "See the work",
  },
};

export default function Hero() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-24"
    >
      {/* ambient halos */}
      <div
        className="halo"
        style={{ top: "8%", left: "12%", width: 460, height: 460, background: "var(--color-gold-deep)" }}
      />
      <div
        className="halo"
        style={{ bottom: "2%", right: "8%", width: 420, height: 420, background: "var(--color-electric)", opacity: 0.28 }}
      />

      {/* 3D scene */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.45, duration: 0.8 }}
          className="eyebrow mb-7 rounded-full border border-line bg-ink/40 px-4 py-2 backdrop-blur-sm"
        >
          {t.eyebrow}
        </motion.div>

        <h1 className="display max-w-5xl text-[clamp(2.6rem,8vw,6.4rem)] text-pearl">
          {[t.line1, t.line2].map((line, li) => (
            <span key={li} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 2.55 + li * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
          <span className="block overflow-hidden">
            <motion.span
              className="block italic gold-foil"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ delay: 2.55 + 2 * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {t.accent}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.05, duration: 0.9 }}
          className="mt-8 max-w-xl text-balance text-base text-mist md:text-lg"
        >
          {t.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.25, duration: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <BookButton size="lg" />
          <a
            href="#trabajo"
            className="rounded-full border border-line px-7 py-4 text-sm text-pearl transition-colors hover:border-gold/50 hover:text-gold"
          >
            {t.secondary}
          </a>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#trabajo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-faint"
      >
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em]">
          {t.scroll}
        </span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-gold" />
        </motion.span>
      </motion.a>
    </section>
  );
}
