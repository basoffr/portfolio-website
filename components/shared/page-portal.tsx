"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { getPageLink } from "@/lib/page-links";

type PagePortalProps = {
  next: string;
  nextLabel?: string;
  previous?: string;
};

export function PagePortal({ next, nextLabel, previous }: PagePortalProps) {
  const router = useRouter();
  const [isExpanding, setIsExpanding] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const label = nextLabel ?? getPageLink(next)?.shortLabel ?? "Volgende";

  const handleClick = () => {
    setIsExpanding(true);
    // Navigate after the expansion animation completes
    setTimeout(() => {
      router.push(next);
    }, 700);
  };

  return (
    <section className="relative flex flex-col items-center gap-8 py-16">
      {/* Previous link (subtle) */}
      {previous && (
        <motion.a
          href={previous}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm text-neutral-500 transition-colors hover:text-orange-400"
        >
          ← {getPageLink(previous)?.shortLabel}
        </motion.a>
      )}

      {/* Main portal element */}
      <div className="relative flex flex-col items-center gap-6">
        {/* Pulsing rings behind the orb */}
        <div className="relative">
          {/* Outer ring - slow pulse */}
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.3, 1] : [1, 1.15, 1],
              opacity: isHovered ? [0.3, 0.6, 0.3] : [0.1, 0.3, 0.1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full border border-orange-500/30"
            style={{ margin: "-20px" }}
          />
          {/* Middle ring */}
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.2, 1] : [1, 1.1, 1],
              opacity: isHovered ? [0.4, 0.7, 0.4] : [0.15, 0.35, 0.15],
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            className="absolute inset-0 rounded-full border border-orange-500/40"
            style={{ margin: "-10px" }}
          />

          {/* The orb itself */}
          <motion.button
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-orange-500/50 bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-sm cursor-pointer sm:h-28 sm:w-28"
          >
            {/* Inner glow */}
            <div className="absolute inset-2 rounded-full bg-orange-500/10 blur-sm" />
            {/* Arrow icon */}
            <motion.span
              animate={{ x: isHovered ? 3 : 0 }}
              className="relative text-2xl text-orange-400"
            >
              →
            </motion.span>
          </motion.button>
        </div>

        {/* Label below orb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
            Volgende
          </p>
          <motion.p
            animate={{ opacity: isHovered ? 1 : 0.7 }}
            className="mt-1 text-lg font-bold text-white"
          >
            {label}
          </motion.p>
        </motion.div>
      </div>

      {/* Full-screen expansion overlay */}
      <AnimatePresence>
        {isExpanding && (
          <motion.div
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{ clipPath: "circle(150% at 50% 50%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[200] bg-[#0a0a0a]"
          >
            {/* Center content during transition */}
            <div className="flex h-full items-center justify-center">
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500"
              >
                {label}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
