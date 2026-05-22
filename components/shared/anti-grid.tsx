"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/motion";

type AntiGridItem = {
  content: string;
  accent?: boolean;
};

type AntiGridProps = {
  items: AntiGridItem[];
  className?: string;
};

export function AntiGrid({ items, className }: AntiGridProps) {
  // Predefined organic positions (rotate, translate offsets)
  const positions = [
    { x: 0, y: 0, rotate: -2, scale: 1 },
    { x: 20, y: -10, rotate: 1.5, scale: 0.95 },
    { x: -15, y: 15, rotate: -1, scale: 1.02 },
    { x: 30, y: 5, rotate: 2, scale: 0.98 },
    { x: -10, y: -5, rotate: -1.5, scale: 1 },
    { x: 25, y: 10, rotate: 1, scale: 0.97 },
  ];

  return (
    <div className={`relative ${className ?? ""}`}>
      {/* Organic background blob */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80%] w-[80%] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-orange-500/[0.02] blur-[40px]" />

      <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => {
          const pos = positions[i % positions.length];
          return (
            <motion.div
              key={item.content}
              initial={{ opacity: 0, y: 30, rotate: pos.rotate * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: pos.rotate }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: ease.smooth }}
              whileHover={{ rotate: 0, scale: 1.03, y: -4 }}
              style={{
                transform: `translateX(${pos.x}px) translateY(${pos.y}px) scale(${pos.scale})`,
              }}
              className={`rounded-2xl border p-6 transition-colors duration-300 ${
                item.accent
                  ? "border-orange-500/20 bg-orange-500/5 hover:border-orange-500/40"
                  : "border-white/5 bg-[#141414] hover:border-white/10"
              }`}
            >
              <p className={`text-sm leading-7 ${item.accent ? "text-orange-300" : "text-neutral-300"}`}>
                {item.content}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
