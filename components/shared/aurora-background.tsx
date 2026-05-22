"use client";

import { motion } from "motion/react";

type AuroraBackgroundProps = {
  children: React.ReactNode;
  className?: string;
};

export function AuroraBackground({ children, className }: AuroraBackgroundProps) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      {/* Aurora gradient blobs - animated */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -50, 50, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-1/4 -top-1/4 h-[60%] w-[60%] rounded-full bg-orange-500/[0.08] blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -80, 60, 0],
            y: [0, 60, -40, 0],
            scale: [1, 0.8, 1.3, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -right-1/4 top-1/4 h-[50%] w-[50%] rounded-full bg-orange-600/[0.06] blur-[100px]"
        />
        <motion.div
          animate={{
            x: [0, 50, -80, 0],
            y: [0, -80, 30, 0],
            scale: [1, 1.1, 0.85, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute -bottom-1/4 left-1/3 h-[45%] w-[45%] rounded-full bg-amber-500/[0.05] blur-[100px]"
        />
        {/* Noise overlay for texture */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')] opacity-50" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
