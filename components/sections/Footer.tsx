"use client";

import WolfMark from "../ui/WolfMark";
import BookButton from "../ui/BookButton";
import MaskText from "../ui/MaskText";
import { useLang } from "@/lib/lang";

export default function Footer() {
  const { lang } = useLang();
  const es = lang === "es";

  return (
    <footer className="relative overflow-hidden border-t border-line bg-obsidian pt-24">
      <div className="halo" style={{ bottom: "-20%", left: "50%", width: 800, height: 500, background: "var(--color-gold-deep)", opacity: 0.12, transform: "translateX(-50%)" }} />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow mb-6">{es ? "¿Listo para empezar?" : "Ready to start?"}</span>
          <MaskText
            as="h2"
            text={es ? "Tu producto merece verse así." : "Your product deserves to look like this."}
            className="display max-w-3xl text-[clamp(2rem,6vw,4.5rem)] text-pearl"
          />
          <div className="mt-10">
            <BookButton size="lg" />
          </div>
        </div>

        <div className="mt-24 rule-gold opacity-40" />

        <div className="flex flex-col items-center justify-between gap-8 py-10 md:flex-row">
          <a href="#top" className="flex items-center gap-2.5 text-gold">
            <WolfMark size={26} />
            <span className="font-serif text-lg text-pearl">
              Black Wolf <span className="text-gold">Studio</span>
            </span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-mist">
            <a href="#trabajo" className="transition-colors hover:text-gold">{es ? "Trabajo" : "Work"}</a>
            <a href="#capacidades" className="transition-colors hover:text-gold">{es ? "Qué hacemos" : "Capabilities"}</a>
            <a href="#proceso" className="transition-colors hover:text-gold">{es ? "Proceso" : "Process"}</a>
            <a href="mailto:alex.ceo@blackwolfsec.io" className="transition-colors hover:text-gold">
              alex.ceo@blackwolfsec.io
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-7 text-xs text-faint md:flex-row">
          <span>© {2026} Black Wolf Studio · {es ? "Una división de Black Wolf" : "A Black Wolf division"}</span>
          <span className="font-mono">{es ? "Diseñado y construido in-house" : "Designed & built in-house"}</span>
        </div>
      </div>
    </footer>
  );
}
