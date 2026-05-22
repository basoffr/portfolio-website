"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export function CursorSpotlight() {
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  const springConfig = { stiffness: 300, damping: 30, mass: 0.5 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-cursor-grow]")) {
        setIsHovering(true);
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-cursor-grow]")) {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseEnter);
    document.addEventListener("mouseout", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseEnter);
      document.removeEventListener("mouseout", handleMouseLeave);
    };
  }, [visible, x, y, isTouch]);

  if (isTouch) return null;

  return (
    <>
      {/* Main spotlight glow */}
      <motion.div
        style={{ x, y }}
        animate={{
          width: isHovering ? 60 : 20,
          height: isHovering ? 60 : 20,
          opacity: visible ? 1 : 0,
        }}
        transition={{ width: { type: "spring", stiffness: 300, damping: 20 }, height: { type: "spring", stiffness: 300, damping: 20 } }}
        className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-500/50 mix-blend-difference"
      />
      {/* Inner dot */}
      <motion.div
        style={{ x, y }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isHovering ? 0 : 1,
        }}
        className="pointer-events-none fixed z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-400"
      />
      {/* Large glow trail */}
      <motion.div
        style={{ x, y }}
        animate={{
          opacity: visible ? 0.15 : 0,
          scale: isHovering ? 2 : 1,
        }}
        transition={{ scale: { type: "spring", stiffness: 200, damping: 20 } }}
        className="pointer-events-none fixed z-[9998] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/20 blur-[60px]"
      />
    </>
  );
}
