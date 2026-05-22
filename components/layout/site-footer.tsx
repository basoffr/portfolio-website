"use client";

import { motion } from "motion/react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-[#0a0a0a]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-8 lg:px-8">
        <div className="space-y-1">
          <p className="text-sm font-medium text-white">Bas Offringa</p>
          <p className="text-xs text-neutral-500">Websiteconcept voor PPG Skills 4</p>
        </div>
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="h-2 w-2 rounded-full bg-orange-500"
        />
      </div>
    </footer>
  );
}
