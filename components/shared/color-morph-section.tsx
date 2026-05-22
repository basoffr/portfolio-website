"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type ColorMorphSectionProps = {
  children: React.ReactNode;
  fromColor?: string;
  toColor?: string;
  className?: string;
};

export function ColorMorphSection({
  children,
  fromColor = "rgba(249,115,22,0.03)",
  toColor = "rgba(249,115,22,0.08)",
  className,
}: ColorMorphSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [fromColor, toColor, fromColor]
  );

  const borderOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.03, 0.1, 0.03]);

  return (
    <motion.section
      ref={ref}
      style={{ backgroundColor }}
      className={`relative rounded-2xl transition-colors ${className ?? ""}`}
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="pointer-events-none absolute inset-0 rounded-2xl border border-orange-500"
      />
      <div className="relative">{children}</div>
    </motion.section>
  );
}
