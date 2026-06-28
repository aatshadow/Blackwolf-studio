"use client";

import { Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import MaskText from "@/components/ui/MaskText";
import { testimonialsFor } from "@/lib/testimonials";
import { useLang } from "@/lib/lang";

const COPY = {
  es: { eyebrow: "Testimonios", headline: "Lo que dicen quienes ya confiaron." },
  en: { eyebrow: "Testimonials", headline: "What those who trusted us say." },
} as const;

export default function Testimonials({
  kind,
  index = "02",
}: {
  kind: "app" | "web";
  index?: string;
}) {
  const { lang } = useLang();
  const t = COPY[lang];
  const items = testimonialsFor(kind);
  if (items.length === 0) return null;

  return (
    <Section id="testimonios" eyebrow={t.eyebrow} index={index}>
      <div className="max-w-3xl">
        <MaskText as="h2" text={t.headline} className="display text-[clamp(2rem,5vw,3.4rem)] text-pearl" />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
        {items.map((it, i) => {
          const initials =
            it.initials ??
            it.name
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("");
          return (
            <Reveal key={i} delay={0.08 * i} y={28}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-ink p-7">
                <Quote className="h-6 w-6 text-gold/70" strokeWidth={1.5} />
                <blockquote className="mt-5 flex-1 text-pretty text-[0.98rem] leading-relaxed text-pearl/90">
                  “{it.quote[lang]}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line/60 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-graphite font-serif text-sm text-gold">
                    {initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-pearl">{it.name}</span>
                    <span className="block truncate font-mono text-[0.62rem] uppercase tracking-wide text-faint">
                      {it.role[lang]} · {it.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
