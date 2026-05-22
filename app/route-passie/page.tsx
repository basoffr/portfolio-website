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

      <PagePortal previous="/waardenvol" next="/inspiratie-motto" />
    </PageShell>
  );
}
