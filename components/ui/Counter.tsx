"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, animate } from "framer-motion";

/** Animated number counter that runs once when it enters view. */
export default function Counter({
  to,
  from = 0,
  duration = 2,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const mv = useMotionValue(from);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current)
          ref.current.textContent =
            prefix + v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, duration, decimals, prefix, suffix, mv]);

  return (
    <span ref={ref} className={className}>
      {prefix + from.toFixed(decimals) + suffix}
    </span>
  );
}
