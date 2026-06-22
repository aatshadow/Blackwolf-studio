"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WolfMark from "./ui/WolfMark";
import { useLang } from "@/lib/lang";

/** Kinetic preloader: sigil stroke draws → wordmark lifts over a gold
 *  horizon line → panel slides up to reveal the site. */
export default function Preloader() {
  const { lang } = useLang();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2350);
    document.body.style.overflow = "hidden";
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-gold"
          >
            <WolfMark size={56} />
          </motion.div>

          <div className="mt-6 overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-2xl font-light tracking-tight text-pearl"
            >
              Black Wolf <span className="gold-foil">Studio</span>
            </motion.div>
          </div>

          <motion.div
            className="mt-5 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 220, opacity: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="eyebrow mt-5"
          >
            {lang === "es" ? "Diseño · Desarrollo · IA" : "Design · Development · AI"}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
