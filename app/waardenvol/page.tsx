"use client";

import { motion } from "motion/react";
import { PageShell } from "@/components/layout/page-shell";
import { PagePortal } from "@/components/shared/page-portal";
import { PageIntro } from "@/components/shared/page-intro";
import { StarrBlock } from "@/components/values/starr-block";
import { Reveal } from "@/components/shared/reveal";
import { SvgDraw } from "@/components/shared/svg-draw";
import { Marquee } from "@/components/shared/marquee";
import { ColorMorphSection } from "@/components/shared/color-morph-section";
import { valuesContent } from "@/content/values-content";

export default function WaardenvolPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Waarde(n)vol"
        title={valuesContent.title}
        intro={valuesContent.intro}
      />

      {/* Values as floating pills — no box around them */}
      <Reveal direction="up">
        <div className="text-center space-y-5">
          <p className="text-sm leading-7 text-neutral-400 max-w-2xl mx-auto">
            {valuesContent.testSummary}
          </p>
          <ul className="flex flex-wrap justify-center gap-3">
            {valuesContent.topValues.map((value, i) => (
              <motion.li
                key={value}
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 400, damping: 15 }}
                className="rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2.5 text-sm font-medium text-orange-400"
              >
                {value}
              </motion.li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Marquee with value words */}
      <Marquee words={valuesContent.topValues} speed={35} />

      {/* STARR stories as a SINGLE flowing column with connectors */}
      <div className="space-y-6">
        {valuesContent.stories.map((story, i) => (
          <div key={story.value}>
            <StarrBlock story={story} />
            {i < valuesContent.stories.length - 1 && (
              <SvgDraw variant="zigzag" className="mx-auto max-w-[120px] opacity-20 my-6" />
            )}
          </div>
        ))}
      </div>

      {/* Conclusion — organic, borderless, full-width feeling */}
      <ColorMorphSection className="p-10 lg:p-14">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">Wat dit zegt over mij als professional</p>
          <p className="text-xl leading-9 text-neutral-200 font-medium">
            {valuesContent.professionalLink}
          </p>
        </div>
      </ColorMorphSection>

      <PagePortal previous="/anybody-somebody" next="/route-passie" />
    </PageShell>
  );
}
