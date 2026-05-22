"use client";

import { motion, type Variants } from "motion/react";
import { revealUp, revealLeft, revealRight, scaleUp, revealDiagonal, ease } from "@/lib/motion";

type Direction = "up" | "left" | "right" | "scale" | "diagonal";

type RevealProps = {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
  once?: boolean;
};

const variantMap: Record<Direction, Variants> = {
  up: revealUp,
  left: revealLeft,
  right: revealRight,
  scale: scaleUp,
  diagonal: revealDiagonal,
};

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className,
  once = true,
}: RevealProps) {
  const variants = variantMap[direction];

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
