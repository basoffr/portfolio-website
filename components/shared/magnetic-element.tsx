"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { magneticSpring } from "@/lib/motion";

type MagneticElementProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
};

export function MagneticElement({
  children,
  className,
  strength = 0.3,
}: MagneticElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPosition({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={position}
      transition={magneticSpring}
      className={className}
    >
      {children}
    </motion.div>
  );
}
