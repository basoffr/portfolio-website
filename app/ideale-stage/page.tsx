"use client";

import { motion } from "motion/react";
import { PageShell } from "@/components/layout/page-shell";
import { PagePortal } from "@/components/shared/page-portal";
import { PageIntro } from "@/components/shared/page-intro";
import { Reveal } from "@/components/shared/reveal";
import { AntiGrid } from "@/components/shared/anti-grid";
import { SvgDraw } from "@/components/shared/svg-draw";
import { ParallaxLayers } from "@/components/shared/parallax-layers";
import { stageContent } from "@/content/stage-content";
import { ease } from "@/lib/motion";

export default function IdealeStagePage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Mijn ideale afstudeerplek"
        title={stageContent.title}
        intro={stageContent.intro}
      />

      {/* Anti-Grid organic layout for preferences */}
      <section>
        <Reveal direction="up">
          <h2 className="text-xl font-bold text-white mb-6">Waar ik naar op zoek ben</h2>
        </Reveal>
        <AntiGrid
          items={stageContent.preferences.map((item, i) => ({
            content: item,
            accent: i === 0,
          }))}
        />
      </section>

      {/* SVG connector between sections */}
      <SvgDraw variant="zigzag" className="mx-auto max-w-md opacity-40" />

      {/* Growth areas — open timeline, no card wrapper */}
      <section className="relative max-w-3xl">
        <ParallaxLayers />
        <div className="relative space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
            Waar ik in wil groeien
          </p>
          <div className="relative">
            <div className="absolute left-[5px] top-1 bottom-1 w-px bg-gradient-to-b from-orange-400/40 to-transparent" />
            {stageContent.growthAreas.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: ease.smooth }}
                className="relative pl-8 py-2"
              >
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[11px] w-[11px] rounded-full border-2 border-orange-400/40 bg-[#0a0a0a]" />
                <p className="text-sm leading-7 text-neutral-300">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fit summary — no card, just strong typography */}
      <Reveal direction="up">
        <section className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">Wat een stagebedrijf over mij moet weten</p>
          <p className="text-xl leading-9 text-neutral-200 font-medium">
            {stageContent.fitSummary}
          </p>
        </section>
      </Reveal>

      <PagePortal previous="/editorial" next="/ik-ken-jou" />
    </PageShell>
  );
}
