"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/motion";

type QuickProfileProps = {
  eyebrow?: string;
  title: string;
  note?: string;
  paragraphs: string[];
};

export function QuickProfile({
  eyebrow,
  title,
  note,
  paragraphs,
}: QuickProfileProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#141414]">
      {/* Diagonal background element */}
      <div className="absolute -right-20 -top-20 h-80 w-80 rotate-12 bg-gradient-to-br from-orange-500/5 to-transparent blur-[60px]" />

      <div className="relative grid gap-10 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: ease.smooth }}
          className="space-y-5"
        >
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {note ? (
            <p className="max-w-md text-base leading-7 text-neutral-500">{note}</p>
          ) : null}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: ease.smooth }}
          className="max-w-3xl space-y-5"
        >
          {paragraphs.map((paragraph, i) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              className="text-base leading-8 text-neutral-300"
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
    </section>
  );
}
