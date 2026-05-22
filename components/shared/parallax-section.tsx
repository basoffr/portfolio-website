"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type ParallaxSectionProps = {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down";
};

export function ParallaxSection({
  children,
  className,
  speed = 0.3,
  direction = "up",
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const range = direction === "up" ? [speed * 100, -speed * 100] : [-speed * 100, speed * 100];
  const y = useTransform(scrollYProgress, [0, 1], range);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}
