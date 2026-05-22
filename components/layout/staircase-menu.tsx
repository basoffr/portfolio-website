"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { NavigationItem } from "@/types/navigation";
import { staircaseItem, ease } from "@/lib/motion";

type StaircaseMenuProps = {
  items: NavigationItem[];
};

export function StaircaseMenu({ items }: StaircaseMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger / Close Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5"
        aria-label={isOpen ? "Sluit menu" : "Open menu"}
      >
        <motion.span
          animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
          className="block h-[2px] w-6 bg-current"
          transition={{ duration: 0.3, ease: ease.smooth }}
        />
        <motion.span
          animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
          className="block h-[2px] w-6 bg-current"
          transition={{ duration: 0.2 }}
        />
        <motion.span
          animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
          className="block h-[2px] w-6 bg-current"
          transition={{ duration: 0.3, ease: ease.smooth }}
        />
      </button>

      {/* Full-screen overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/98 backdrop-blur-xl"
          >
            {/* Background glow */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-orange-500/5 blur-[120px]" />

            <nav className="relative flex flex-col items-start gap-2 px-8">
              {items.map((item, i) => (
                <motion.div
                  key={item.href}
                  custom={i}
                  variants={staircaseItem}
                  initial="closed"
                  animate="open"
                  exit="exit"
                  style={{ paddingLeft: `${i * 1.2}rem` }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="group relative block py-2"
                  >
                    <span className="text-sm font-medium uppercase tracking-[0.3em] text-neutral-500 transition-colors group-hover:text-orange-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="ml-4 text-4xl font-bold tracking-tight text-white transition-colors group-hover:text-orange-400 sm:text-5xl md:text-6xl">
                      {item.label}
                    </span>
                    {/* Hover line */}
                    <motion.span
                      className="absolute -bottom-1 left-0 h-[2px] w-0 bg-orange-500 transition-all group-hover:w-full"
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Bottom info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute bottom-8 left-8 text-sm text-neutral-500"
            >
              <p>Bas Offringa</p>
              <p className="text-orange-500/70">Open voor een afstudeerplek</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
