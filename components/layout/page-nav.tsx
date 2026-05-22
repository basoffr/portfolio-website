"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { getPageLink } from "@/lib/page-links";

type PageNavProps = {
  previous?: string;
  next?: string;
  nextLabel?: string;
};

export function PageNav({ previous, next, nextLabel }: PageNavProps) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <div>
        {previous ? (
          <motion.div whileHover={{ x: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <Link
              href={previous}
              className="group flex items-center gap-3 rounded-xl border border-white/5 bg-[#141414] px-6 py-5 transition-colors duration-300 hover:border-orange-500/20"
            >
              <span className="text-orange-500 transition-transform duration-300 group-hover:-translate-x-1">←</span>
              <span className="text-sm font-medium text-neutral-300">
                Vorige: {getPageLink(previous)?.shortLabel}
              </span>
            </Link>
          </motion.div>
        ) : null}
      </div>
      <div className="sm:text-right">
        {next ? (
          <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <Link
              href={next}
              className="group flex items-center justify-end gap-3 rounded-xl border border-orange-500/30 bg-orange-500/10 px-6 py-5 transition-all duration-300 hover:bg-orange-500/20 hover:border-orange-500/50"
            >
              <span className="text-sm font-medium text-orange-400">
                {nextLabel ?? `Volgende: ${getPageLink(next)?.shortLabel}`}
              </span>
              <span className="text-orange-500 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        ) : null}
      </div>
    </motion.nav>
  );
}
