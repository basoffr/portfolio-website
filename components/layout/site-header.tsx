"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { NavigationItem } from "@/types/navigation";
import { StaircaseMenu } from "./staircase-menu";
import { MagneticElement } from "@/components/shared/magnetic-element";

type SiteHeaderProps = {
  items: NavigationItem[];
};

export function SiteHeader({ items }: SiteHeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
        <MagneticElement strength={0.2}>
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-black">
              B
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.24em] text-white transition-colors group-hover:text-orange-400">
              Bas Offringa
            </span>
          </Link>
        </MagneticElement>

        {/* Desktop nav with dot indicators */}
        <nav className="hidden items-center gap-6 lg:flex">
          {items.map((item) => (
            <MagneticElement key={item.href} strength={0.15}>
              <Link
                href={item.href}
                className="group relative text-sm font-medium text-neutral-400 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange-500 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </MagneticElement>
          ))}
        </nav>

        {/* Mobile staircase menu */}
        <div className="lg:hidden">
          <StaircaseMenu items={items} />
        </div>
      </div>
    </motion.header>
  );
}
