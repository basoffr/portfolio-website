"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/motion";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  intro: string;
};

export function PageIntro({ eyebrow, title, intro }: PageIntroProps) {
  const words = title.split(" ");

  return (
    <section className="relative space-y-6 py-8">
      {/* Background glow */}
      <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-orange-500/5 blur-[100px]" />

      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: ease.smooth }}
        className="relative text-sm font-semibold uppercase tracking-[0.3em] text-orange-500"
      >
        {eyebrow}
      </motion.p>

      {/* Kinetic typography - word by word reveal */}
      <h1 className="relative max-w-5xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.5,
              delay: 0.1 + i * 0.06,
              ease: ease.smooth,
            }}
            className="mr-[0.3em] inline-block"
          >
            {word}
          </motion.span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: ease.smooth }}
        className="relative max-w-3xl text-lg leading-8 text-neutral-400"
      >
        {intro}
      </motion.p>

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.6, ease: ease.smooth }}
        className="h-px w-full max-w-xs origin-left bg-gradient-to-r from-orange-500 to-transparent"
      />
    </section>
  );
}
