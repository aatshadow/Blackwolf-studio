"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

/** Fade + rise (or directional) reveal when the element enters view. */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  className,
  once = true,
  duration = 0.85,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
  once?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount: 0.25 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
