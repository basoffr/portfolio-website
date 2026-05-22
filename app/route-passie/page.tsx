"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { PageShell } from "@/components/layout/page-shell";
import { PagePortal } from "@/components/shared/page-portal";
import { PageIntro } from "@/components/shared/page-intro";
import { Reveal } from "@/components/shared/reveal";
import { SvgDraw } from "@/components/shared/svg-draw";
import { ColorMorphSection } from "@/components/shared/color-morph-section";
import { routePassieContent } from "@/content/route-passie-content";
import { ease } from "@/lib/motion";

export default function RoutePassiePage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Mijn route en passie"
        title={routePassieContent.title}
        intro={routePassieContent.intro}
      />

      {/* Full-bleed image with overlapping text — no card */}
      <section className="relative">
        <Reveal direction="up">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src={routePassieContent.image}
              alt="Bas tijdens zijn diploma-uitreiking"
              width={1600}
              height={800}
              className="w-full h-[50vh] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />

            {/* Text overlapping the image — no separate card */}
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
              <h2 className="text-2xl font-bold text-white lg:text-3xl">
                Mijn route tot nu toe
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Paragraphs flow directly below — naked, no box */}
        <div className="max-w-3xl mx-auto space-y-5 pt-8">
          {routePassieContent.routeParagraphs.map((paragraph, i) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-sm leading-8 text-neutral-300"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </section>

      <SvgDraw variant="flow" className="mx-auto max-w-sm opacity-30" />

      {/* Two columns but NOT cards — just bare content with a divider */}
      <section className="relative max-w-4xl mx-auto">
        <div className="grid gap-12 lg:grid-cols-2 lg:divide-x lg:divide-white/5">
          {/* Left: Passion */}
          <div className="space-y-6">
            <Reveal direction="left">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
                Waar ik energie van krijg
              </p>
            </Reveal>
            <div className="relative">
              <div className="absolute left-[5px] top-1 bottom-1 w-px bg-gradient-to-b from-orange-500/40 to-transparent" />
              {routePassieContent.passionPoints.map((point, i) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: ease.smooth }}
                  className="relative pl-8 py-2"
                >
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[11px] w-[11px] rounded-full border-2 border-orange-500/50 bg-[#0a0a0a]" />
                  <p className="text-sm leading-7 text-neutral-300">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Growth */}
          <div className="space-y-6 lg:pl-12">
            <Reveal direction="right">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
                Waar ik verder in wil groeien
              </p>
            </Reveal>
            <div className="relative">
              <div className="absolute left-[5px] top-1 bottom-1 w-px bg-gradient-to-b from-orange-400/30 to-transparent" />
              {routePassieContent.futureSkills.map((point, i) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: ease.smooth }}
                  className="relative pl-8 py-2"
                >
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[11px] w-[11px] rounded-full border-2 border-orange-400/40 bg-[#0a0a0a]" />
                  <p className="text-sm leading-7 text-neutral-300">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Personal passions — flowing paragraph, not a list */}
      <Reveal direction="up">
        <section className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500 mb-4">
            Buiten werk
          </p>
          <p className="text-base leading-8 text-neutral-300">
            {routePassieContent.personalPassions}
          </p>
        </section>
      </Reveal>

      <SvgDraw variant="branch" className="mx-auto max-w-xs opacity-30" />

      {/* A day in the life */}
      <section className="relative max-w-4xl mx-auto">
        <Reveal direction="up">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500 mb-2">
            {routePassieContent.dayInTheLife.title}
          </p>
          <h2 className="text-2xl font-bold text-white mb-6">
            {routePassieContent.dayInTheLife.intro}
          </h2>
        </Reveal>

        {/* Energy curve visualization */}
        <div className="grid grid-cols-4 gap-3 mb-10">
          {routePassieContent.dayInTheLife.timeBlocks.map((block, i) => (
            <motion.div
              key={block.time}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: ease.smooth }}
              className="relative flex flex-col items-center gap-3"
            >
              {/* Energy bar */}
              <div className="relative h-32 w-full flex items-end justify-center">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${block.energy}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.8, ease: ease.smooth }}
                  className="w-full max-w-[48px] rounded-t-lg bg-gradient-to-t from-orange-500/20 to-orange-400/40 relative overflow-hidden"
                >
                  <motion.div
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    className="absolute inset-0 bg-gradient-to-t from-transparent to-orange-400/20"
                  />
                </motion.div>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-white">{block.time}</p>
                <p className="text-[10px] text-neutral-500 mt-0.5">{block.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Text paragraphs */}
        <div className="max-w-3xl mx-auto space-y-5">
          {routePassieContent.dayInTheLife.paragraphs.map((paragraph, i) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-sm leading-8 text-neutral-300"
            >
              {paragraph}
            </motion.p>
          ))}

          <Reveal direction="up" delay={0.2}>
            <blockquote className="border-l-2 border-orange-500/30 pl-6 py-2 mt-6">
              <p className="text-base leading-8 text-neutral-400 italic">
                {routePassieContent.dayInTheLife.conclusion}
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <PagePortal previous="/waardenvol" next="/inspiratie-motto" />
    </PageShell>
  );
}
