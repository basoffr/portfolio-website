"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { PageShell } from "@/components/layout/page-shell";
import { PagePortal } from "@/components/shared/page-portal";
import { PageIntro } from "@/components/shared/page-intro";
import { Reveal } from "@/components/shared/reveal";
import { Marquee } from "@/components/shared/marquee";
import { TextScatter } from "@/components/shared/text-scatter";
import { inspirationContent } from "@/content/inspiration-content";
import { ease } from "@/lib/motion";

export default function InspiratieMottoPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Mijn inspiratie en motto"
        title={inspirationContent.title}
        intro={inspirationContent.intro}
      />

      {/* Full-bleed image with cinematic overlap */}
      <section className="relative">
        <Reveal direction="up">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src={inspirationContent.fatherImage}
              alt="Portret van mijn vader"
              width={800}
              height={800}
              className="w-full h-[45vh] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
              <h2 className="text-2xl font-bold text-white lg:text-3xl">
                Wat ik van mijn vader heb geleerd
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Flowing text — no card */}
        <div className="max-w-3xl mx-auto space-y-5 pt-8">
          {inspirationContent.lessonsIntro.map((paragraph, i) => (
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

          {/* Lesson points as timeline dots */}
          <div className="relative pt-4">
            <div className="absolute left-[5px] top-5 bottom-1 w-px bg-gradient-to-b from-orange-500/40 to-transparent" />
            {inspirationContent.lessonPoints.map((point, i) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: -15 }}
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
      </section>

      {/* Motto as scattered text that assembles */}
      <TextScatter text={inspirationContent.motto} className="py-8" />

      {/* Infinite motto marquee */}
      <Marquee words={inspirationContent.motto.split(" ")} speed={40} reverse />

      {/* Motto explanation — open typography, no boxes */}
      <section className="max-w-3xl mx-auto space-y-8">
        <Reveal direction="up">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
              Mijn motto
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {inspirationContent.motto}
            </h2>
          </div>
        </Reveal>

        <div className="space-y-4">
          {inspirationContent.mottoExplanation.map((paragraph, i) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="text-base leading-8 text-neutral-300"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <Reveal direction="up" delay={0.1}>
          <blockquote className="border-l-2 border-orange-500/40 pl-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500 mb-3">
              Concreet voorbeeld
            </p>
            <p className="text-sm leading-8 text-neutral-400">
              {inspirationContent.mottoExample}
            </p>
          </blockquote>
        </Reveal>
      </section>

      <PagePortal previous="/route-passie" next="/contact" />
    </PageShell>
  );
}
