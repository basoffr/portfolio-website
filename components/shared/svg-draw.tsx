"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type SvgDrawProps = {
  className?: string;
  variant?: "flow" | "zigzag" | "circle" | "branch";
};

const paths: Record<string, string> = {
  flow: "M 10 80 C 40 10, 65 10, 95 80 S 150 150, 180 80 S 240 10, 270 80 S 330 150, 360 80",
  zigzag: "M 0 40 L 60 10 L 120 70 L 180 20 L 240 60 L 300 10 L 360 50",
  circle: "M 180 10 A 80 80 0 1 1 179.99 10",
  branch: "M 10 180 Q 90 180 90 100 Q 90 50 140 50 M 90 100 Q 90 140 140 140 M 90 140 Q 90 170 130 180",
};

export function SvgDraw({ className, variant = "flow" }: SvgDrawProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end center"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div ref={ref} className={className}>
      <svg
        viewBox="0 0 360 180"
        fill="none"
        className="w-full h-auto"
        preserveAspectRatio="none"
      >
        {/* Ghost path (track) */}
        <path
          d={paths[variant]}
          stroke="rgba(249, 115, 22, 0.08)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Animated drawn path */}
        <motion.path
          d={paths[variant]}
          stroke="url(#gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          style={{ pathLength, opacity }}
        />
        {/* Glow path */}
        <motion.path
          d={paths[variant]}
          stroke="rgba(249, 115, 22, 0.3)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          filter="blur(4px)"
          style={{ pathLength, opacity }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="50%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
