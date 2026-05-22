"use client";

import { motion } from "motion/react";
import { ValueStory } from "@/types/content";
import { ease } from "@/lib/motion";

type StarrBlockProps = {
  story: ValueStory;
};

const starrSteps = [
  { key: "situation", label: "Situatie" },
  { key: "task", label: "Taak" },
  { key: "action", label: "Actie" },
  { key: "result", label: "Resultaat" },
  { key: "reflection", label: "Reflectie" },
] as const;

export function StarrBlock({ story }: StarrBlockProps) {
  const storyData: Record<string, string> = {
    situation: story.situation,
    task: story.task,
    action: story.action,
    result: story.result,
    reflection: story.reflection,
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: ease.smooth }}
      className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#141414] p-8"
    >
      {/* Background accent */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/5 blur-[60px]" />

      <div className="relative space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
          {story.value}
        </p>
        <h2 className="text-2xl font-bold text-white">
          {story.title}
        </h2>
      </div>

      {/* Timeline-style STARR steps */}
      <dl className="relative mt-8 space-y-0">
        {/* Vertical line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-orange-500/50 via-orange-500/20 to-transparent" />

        {starrSteps.map((step, i) => (
          <motion.div
            key={step.key}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: ease.smooth }}
            className="relative pl-8 pb-6 last:pb-0"
          >
            {/* Timeline dot */}
            <div className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-orange-500/50 bg-[#0a0a0a]">
              <div className="absolute inset-1 rounded-full bg-orange-500/70" />
            </div>

            <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400/80">
              {step.label}
            </dt>
            <dd className="mt-2 text-sm leading-7 text-neutral-300">
              {storyData[step.key]}
            </dd>
          </motion.div>
        ))}
      </dl>
    </motion.section>
  );
}
