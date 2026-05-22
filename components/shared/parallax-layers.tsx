"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type ParallaxLayersProps = {
  className?: string;
};

export function ParallaxLayers({ className }: ParallaxLayersProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Each layer moves at a different speed
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const y4 = useTransform(scrollYProgress, [0, 1], [40, -80]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const scale1 = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      {/* Layer 1: Deepest - large blurred orb, slowest */}
      <motion.div
        style={{ y: y1, scale: scale1 }}
        className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-orange-500/[0.04] blur-[100px]"
      />

      {/* Layer 2: Mid-depth - geometric ring */}
      <motion.div
        style={{ y: y2, rotate: rotate1 }}
        className="absolute right-10 top-20 h-40 w-40 rounded-full border border-orange-500/10"
      />

      {/* Layer 3: Foreground - small dots/shapes, fastest */}
      <motion.div
        style={{ y: y3, rotate: rotate2 }}
        className="absolute left-1/4 bottom-1/3 h-3 w-3 rounded-full bg-orange-500/20"
      />
      <motion.div
        style={{ y: y4 }}
        className="absolute right-1/3 top-1/2 h-2 w-2 rounded-full bg-orange-400/30"
      />

      {/* Layer 4: Diagonal line element */}
      <motion.div
        style={{ y: y2, rotate: rotate1 }}
        className="absolute left-1/2 top-10 h-px w-32 origin-left bg-gradient-to-r from-orange-500/20 to-transparent"
      />

      {/* Layer 5: Another ring, different speed */}
      <motion.div
        style={{ y: y4, rotate: rotate2 }}
        className="absolute -right-10 bottom-20 h-64 w-64 rounded-full border border-white/[0.03]"
      />
    </div>
  );
}
