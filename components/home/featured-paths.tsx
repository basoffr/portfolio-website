"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FeatureCard } from "@/types/content";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { SpotlightCard } from "@/components/shared/spotlight-card";

type FeaturedPathsProps = {
  items: FeatureCard[];
};

export function FeaturedPaths({ items }: FeaturedPathsProps) {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500"
        >
          Snelle routes
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          De belangrijkste delen van mijn verhaal
        </motion.h2>
      </div>

      {/* Horizontal snap-scroll on mobile, grid on desktop */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
      >
        {items.map((item, index) => (
          <motion.div
            key={item.href}
            variants={staggerItem}
            className="min-w-[320px] snap-center lg:min-w-0"
          >
            <SpotlightCard className="h-full">
            <Link
              href={item.href}
              className="group relative flex h-full flex-col p-7"
            >
              {/* Top accent line */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Number */}
              <span className="relative text-5xl font-bold text-white/5 transition-colors duration-300 group-hover:text-orange-500/10">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="relative mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">
                {item.eyebrow}
              </p>
              <h3 className="relative mt-3 text-xl font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="relative mt-3 flex-1 text-sm leading-7 text-neutral-400">
                {item.description}
              </p>

              {/* Arrow indicator */}
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-all duration-300 group-hover:text-orange-400 group-hover:translate-x-1">
                Bekijk deze pagina
                <motion.span
                  className="inline-block"
                  whileHover={{ x: 4 }}
                >
                  →
                </motion.span>
              </span>
            </Link>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
