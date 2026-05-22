"use client";

import { motion } from "motion/react";
import { PageShell } from "@/components/layout/page-shell";
import { PagePortal } from "@/components/shared/page-portal";
import { PageIntro } from "@/components/shared/page-intro";
import { Reveal } from "@/components/shared/reveal";
import { SvgDraw } from "@/components/shared/svg-draw";
import { ParallaxLayers } from "@/components/shared/parallax-layers";
import { ColorMorphSection } from "@/components/shared/color-morph-section";
import { editorialContent } from "@/content/editorial-content";
import { ease } from "@/lib/motion";

export default function EditorialPage() {
  return (
    <PageShell>
      {/* Hero-style intro — no sidebar card */}
      <div className="max-w-4xl">
        <PageIntro
          eyebrow="Editorial"
          title={editorialContent.title}
          intro={editorialContent.intro}
        />
      </div>

      {/* Lead quote — large, typographic, no box */}
      <Reveal direction="up">
        <blockquote className="relative max-w-3xl pl-8 border-l-2 border-orange-500/40">
          <p className="text-2xl font-semibold leading-10 text-white lg:text-3xl">
            {editorialContent.lead}
          </p>
        </blockquote>
      </Reveal>

      {/* Flowing paragraphs — naked, editorial style */}
      <article className="max-w-3xl space-y-6">
        {editorialContent.paragraphs.map((paragraph, i) => (
          <motion.p
            key={paragraph}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="text-base leading-8 text-neutral-300"
          >
            {paragraph}
          </motion.p>
        ))}
      </article>

      {/* Principles — inline flowing text, not boxed cards */}
      <div className="max-w-3xl flex flex-wrap gap-x-6 gap-y-3">
        {editorialContent.principles.map((item, i) => (
          <motion.span
            key={item}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 300, damping: 20 }}
            className="inline-flex items-center gap-2 text-sm text-neutral-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            {item}
          </motion.span>
        ))}
      </div>

      <SvgDraw variant="flow" className="mx-auto max-w-md opacity-30" />

      {/* Personal moments + feedback as alternating left-border quotes — no boxes */}
      <section className="max-w-3xl space-y-10">
        <Reveal direction="left">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
              Twee persoonlijke momenten
            </p>
            {editorialContent.personalMoments.map((item, i) => (
              <motion.p
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="border-l-2 border-orange-500/30 pl-5 text-sm leading-7 text-neutral-400"
              >
                {item}
              </motion.p>
            ))}
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.1}>
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
              Verwerkte feedback
            </p>
            {editorialContent.feedback.map((item, i) => (
              <motion.p
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="border-l-2 border-white/10 pl-5 text-sm leading-7 text-neutral-400"
              >
                {item}
              </motion.p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Process — horizontal numbered flow, not 3-col card grid */}
      <ColorMorphSection className="p-8 lg:p-12">
        <ParallaxLayers />
        <div className="relative space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
              Hoe ik dit heb aangepakt
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Eerst inhoud, daarna vorm.
            </h2>
          </div>

          {/* Horizontal numbered timeline — not cards */}
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-5 left-0 right-0 h-px bg-gradient-to-r from-orange-500/40 via-orange-500/20 to-transparent hidden lg:block" />

            <div className="grid gap-8 lg:grid-cols-3">
              {editorialContent.processSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6, ease: ease.smooth }}
                  className="relative pt-10 lg:pt-12"
                >
                  {/* Number node */}
                  <div className="absolute top-0 left-0 lg:left-1/2 lg:-translate-x-1/2 flex items-center justify-center h-10 w-10 rounded-full border-2 border-orange-500/40 bg-[#0a0a0a] text-sm font-bold text-orange-500">
                    {index + 1}
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-neutral-400">
                    {step.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ColorMorphSection>

      <PagePortal previous="/" next="/ideale-stage" />
    </PageShell>
  );
}
