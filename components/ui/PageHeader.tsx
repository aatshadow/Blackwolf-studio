"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import BookButton from "./BookButton";
import { useLang } from "@/lib/lang";

type Dict = { es: string; en: string };

/** Lightweight hero for sub-pages (no preloader delays). Title supports a
 *  gold-foil highlight word. Primary CTA books; secondary scrolls to an id. */
export default function PageHeader({
  eyebrow,
  title,
  highlight,
  sub,
  secondaryHref = "#contenido",
  secondaryLabel,
  accent = "var(--color-gold)",
}: {
  eyebrow: Dict;
  title: Dict;
  highlight?: Dict;
  sub: Dict;
  secondaryHref?: string;
  secondaryLabel?: Dict;
  accent?: string;
}) {
  const { lang } = useLang();

  return (
    <section className="relative flex min-h-[78vh] flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-36 text-center md:pt-44">
      {/* ambient halos */}
      <div className="halo" style={{ top: "6%", left: "14%", width: 420, height: 420, background: accent, opacity: 0.18 }} />
      <div className="halo" style={{ bottom: "0%", right: "10%", width: 380, height: 380, background: "#c98a56", opacity: 0.16 }} />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="eyebrow mb-7 rounded-full border border-line bg-ink/40 px-4 py-2 backdrop-blur-sm"
        style={{ color: accent }}
      >
        {eyebrow[lang]}
      </motion.div>

      <h1 className="display max-w-4xl text-[clamp(2.4rem,7vw,5.2rem)] text-pearl">
        <motion.span
          className="block"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          {title[lang]}
        </motion.span>
        {highlight && (
          <motion.span
            className="block italic gold-foil"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {highlight[lang]}
          </motion.span>
        )}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.32 }}
        className="mt-8 max-w-xl text-balance text-base text-mist md:text-lg"
      >
        {sub[lang]}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.42 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <BookButton size="lg" />
        <a
          href={secondaryHref}
          className="flex items-center gap-2 rounded-full border border-line px-7 py-4 text-sm text-pearl transition-colors hover:border-gold/50 hover:text-gold"
        >
          {(secondaryLabel ?? { es: "Ver más", en: "See more" })[lang]}
          <ArrowDown size={15} />
        </a>
      </motion.div>
    </section>
  );
}
