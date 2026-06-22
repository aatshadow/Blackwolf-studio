"use client";

import { ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";
import { useLang } from "@/lib/lang";

/** The signature gold "Reserva Ahora" CTA. Scrolls to #reserva. */
export default function BookButton({
  size = "md",
  label,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const { lang } = useLang();
  const text = label ?? (lang === "es" ? "Reserva Ahora" : "Book a Call");

  const pad =
    size === "lg"
      ? "px-9 py-5 text-base"
      : size === "sm"
        ? "px-5 py-2.5 text-sm"
        : "px-7 py-4 text-sm";

  return (
    <Magnetic strength={0.35} className={className}>
      <a
        href="#reserva"
        className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full ${pad} font-medium tracking-tight text-obsidian`}
        style={{
          background:
            "linear-gradient(100deg,#8b7340 0%,#e0c181 40%,#fff6df 50%,#e0c181 60%,#8b7340 100%)",
          backgroundSize: "220% auto",
          boxShadow: "0 0 0 1px rgba(224,193,129,0.5), 0 18px 50px -12px rgba(201,169,106,0.55)",
        }}
      >
        <span className="relative z-10">{text}</span>
        <ArrowUpRight
          className="relative z-10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          size={size === "lg" ? 20 : 16}
          strokeWidth={2.2}
        />
        <span
          aria-hidden
          className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-700 ease-out group-hover:translate-x-full"
          style={{ mixBlendMode: "overlay" }}
        />
      </a>
    </Magnetic>
  );
}
