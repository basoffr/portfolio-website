"use client";

import { motion } from "motion/react";
import { FeaturedPaths } from "@/components/home/featured-paths";
import { HeroSection } from "@/components/home/hero-section";
import { QuickProfile } from "@/components/home/quick-profile";
import { Reveal } from "@/components/shared/reveal";
import { CTAButton } from "@/components/shared/cta-button";
import { PagePortal } from "@/components/shared/page-portal";
import { SvgDraw } from "@/components/shared/svg-draw";
import { ParallaxLayers } from "@/components/shared/parallax-layers";
import { Marquee } from "@/components/shared/marquee";
import { TextScatter } from "@/components/shared/text-scatter";
import { homeContent } from "@/content/home-content";
import { ease } from "@/lib/motion";

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection
        image={homeContent.hero.image}
        name={homeContent.hero.name}
        tagline={homeContent.hero.tagline}
        labels={homeContent.hero.labels}
        note={homeContent.heroNote}
      />

      {/* Marquee bleeds between hero and profile — no gap, full-width */}
      <div className="-mt-8 relative z-10">
        <Marquee words={["CREATIEF", "STRATEGISCH", "BETROKKEN", "ONDERNEMEND", "RESULTAATGERICHT"]} />
      </div>

      <div className="pt-16 lg:pt-24">
        <QuickProfile
          eyebrow={homeContent.profileLead.eyebrow}
          title={homeContent.profileLead.title}
          note={homeContent.profileLead.note}
          paragraphs={homeContent.intro}
        />
      </div>

      {/* TextScatter as full-width statement */}
      <div className="py-16 lg:py-24">
        <TextScatter text="Ik zoek een plek waar ik impact maak" />
      </div>

      <SvgDraw variant="flow" className="mx-auto max-w-md opacity-30" />

      {/* Site opbouw — flowing content, no cards */}
      <section className="relative py-16 lg:py-24">
        <ParallaxLayers />
        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          <Reveal direction="up">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
              Zo is de site opgebouwd
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.1}>
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.1]">
              Geen losse rubrieken, maar een verhaal dat laat zien hoe ik werk en wat ik zoek.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <p className="max-w-2xl mx-auto text-base leading-8 text-neutral-400">
              {homeContent.storyIntro}
            </p>
          </Reveal>
        </div>

        {/* Focus points as timeline */}
        <div className="relative max-w-2xl mx-auto mt-12">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/40 via-orange-500/10 to-transparent" />
          {homeContent.focusPoints.map((point, i) => (
            <motion.div
              key={point}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: ease.smooth }}
              className="relative pl-14 py-4"
            >
              <div className="absolute left-[18px] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-orange-500/50 bg-[#0a0a0a]" />
              <p className="text-sm leading-7 text-neutral-300">
                <span className="mr-3 text-orange-500 font-bold">{String(i + 1).padStart(2, "0")}</span>
                {point}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <CTAButton href="/contact" variant="secondary">
            Open voor een afstudeerplek
          </CTAButton>
        </div>
      </section>

      {/* Featured paths */}
      <div className="pt-8 lg:pt-16 space-y-20">
        <FeaturedPaths items={homeContent.featuredPaths} />
        <PagePortal next="/editorial" nextLabel="Begin het verhaal" />
      </div>
    </div>
  );
}
