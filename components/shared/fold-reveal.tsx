"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type FoldRevealProps = {
  front: React.ReactNode;
  behind: React.ReactNode;
  className?: string;
};

export function FoldReveal({ front, behind, className }: FoldRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Front panel folds away in the middle of the scroll
  const rotateX = useTransform(scrollYProgress, [0.2, 0.45, 0.6], [0, 0, -95]);
  const frontOpacity = useTransform(scrollYProgress, [0.2, 0.45, 0.58], [1, 1, 0]);
  const frontScale = useTransform(scrollYProgress, [0.2, 0.45, 0.6], [1, 1, 0.92]);

  // Behind content reveals
  const behindOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const behindY = useTransform(scrollYProgress, [0.4, 0.65], [40, 0]);
  const behindScale = useTransform(scrollYProgress, [0.4, 0.65], [0.96, 1]);

  // Shadow on fold
  const shadowOpacity = useTransform(scrollYProgress, [0.3, 0.55], [0, 0.7]);

  return (
    <div ref={containerRef} className={`relative h-[250vh] ${className ?? ""}`}>
      <div className="sticky top-0 h-screen overflow-hidden" style={{ perspective: "1200px" }}>
        {/* The "behind" content (revealed after fold) */}
        <motion.div
          style={{ opacity: behindOpacity, y: behindY, scale: behindScale }}
          className="absolute inset-0 flex items-center justify-center overflow-y-auto px-4 sm:px-8"
        >
          {behind}
        </motion.div>

        {/* The front panel that folds away — has solid bg so it fully covers */}
        <motion.div
          style={{
            rotateX,
            opacity: frontOpacity,
            scale: frontScale,
            transformOrigin: "top center",
          }}
          className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a]"
        >
          {front}

          {/* Fold shadow that grows as it tips */}
          <motion.div
            style={{ opacity: shadowOpacity }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"
          />
        </motion.div>
      </div>
    </div>
  );
}
