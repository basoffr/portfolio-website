"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type MarqueeProps = {
  words: string[];
  speed?: number;
  className?: string;
  reverse?: boolean;
};

export function Marquee({ words, speed = 30, className, reverse = false }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Move based on scroll for extra dynamism
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reverse ? ["-10%", "10%"] : ["10%", "-10%"]
  );

  const text = words.join(" \u2022 ") + " \u2022 ";

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden py-6 ${className ?? ""}`}
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 z-10 w-20 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 z-10 w-20 bg-gradient-to-l from-[#0a0a0a] to-transparent" />

      <motion.div style={{ x }} className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: reverse ? ["0%", "-50%"] : ["-50%", "0%"] }}
          transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0"
        >
          <span className="text-4xl font-bold uppercase tracking-[0.1em] text-white/[0.03] sm:text-6xl lg:text-8xl">
            {text}
          </span>
          <span className="text-4xl font-bold uppercase tracking-[0.1em] text-white/[0.03] sm:text-6xl lg:text-8xl">
            {text}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
