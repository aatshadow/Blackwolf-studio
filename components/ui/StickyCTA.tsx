"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import { useLang } from "@/lib/lang";

/** Floating re-docking CTA dock. Appears after the hero and hides
 *  once the booking form (#reserva) is in view. */
export default function StickyCTA() {
  const { lang } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const reserva = document.getElementById("reserva");
      const reservaTop = reserva
        ? reserva.getBoundingClientRect().top + window.scrollY
        : Infinity;
      const past = y < reservaTop - window.innerHeight * 0.9;
      setShow(y > window.innerHeight * 0.8 && y < max - 40 && past);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4"
        >
          <a
            href="#reserva"
            className="group flex items-center gap-3 rounded-full border border-gold/30 bg-ink/80 py-2 pl-5 pr-2 backdrop-blur-xl"
            style={{ boxShadow: "0 20px 60px -20px rgba(0,0,0,0.8)" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-up opacity-70 pulse-dot" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-up" />
            </span>
            <span className="text-sm text-pearl">
              {lang === "es"
                ? "Plazas abiertas este mes"
                : "Slots open this month"}
            </span>
            <span
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-obsidian"
              style={{
                background:
                  "linear-gradient(100deg,#8b7340,#e0c181,#fff6df,#e0c181,#8b7340)",
                backgroundSize: "200% auto",
              }}
            >
              <CalendarCheck size={15} strokeWidth={2.2} />
              {lang === "es" ? "Reserva Ahora" : "Book Now"}
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
