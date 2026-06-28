"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import WolfMark from "./ui/WolfMark";
import BookButton from "./ui/BookButton";
import { useLang } from "@/lib/lang";

const LINKS = [
  { href: "/apps", es: "Apps", en: "Apps" },
  { href: "/webs", es: "Webs", en: "Webs" },
  { href: "/about", es: "Estudio", en: "About" },
];

export default function Nav() {
  const { lang, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[75] flex justify-center px-4 pt-4"
      >
        <nav
          className={`flex w-full max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-5 ${
            scrolled
              ? "border border-line bg-ink/70 backdrop-blur-xl"
              : "border border-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5 text-gold">
            <WolfMark size={26} />
            <span className="font-serif text-lg tracking-tight text-pearl">
              Black Wolf <span className="text-gold">Studio</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-mist transition-colors hover:text-pearl"
              >
                {lang === "es" ? l.es : l.en}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggle}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-mist transition-colors hover:text-gold"
              aria-label="Toggle language"
            >
              {lang === "es" ? "EN" : "ES"}
            </button>
            <div className="hidden sm:block">
              <BookButton size="sm" />
            </div>
            <button
              onClick={() => setOpen(true)}
              className="text-pearl lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col bg-obsidian p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg text-pearl">
                Black Wolf <span className="text-gold">Studio</span>
              </span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={24} className="text-pearl" />
              </button>
            </div>
            <div className="mt-16 flex flex-1 flex-col gap-2">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-5xl font-light tracking-tight text-pearl"
                  >
                    {lang === "es" ? l.es : l.en}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div onClick={() => setOpen(false)}>
              <BookButton size="lg" className="w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
