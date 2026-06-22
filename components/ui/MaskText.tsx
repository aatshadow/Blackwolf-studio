"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/** Word-by-word mask reveal. Pass a string; words rise from behind a mask
 *  with a stagger as the element enters the viewport. */
export default function MaskText({
  text,
  className = "",
  delay = 0,
  once = true,
  as = "div",
}: {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
  as?: "div" | "h1" | "h2" | "h3" | "p" | "span";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount: 0.35 });
  const words = text.split(" ");
  const Tag = motion[as];

  return (
    <Tag ref={ref as never} className={className} style={{ display: "block" }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}
        >
          <motion.span
            style={{ display: "inline-block", willChange: "transform" }}
            initial={{ y: "110%" }}
            animate={inView ? { y: "0%" } : { y: "110%" }}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
