"use client";

import { motion } from "motion/react";
import { PageShell } from "@/components/layout/page-shell";
import { PagePortal } from "@/components/shared/page-portal";
import { PeopleGrid } from "@/components/people/people-grid";
import { PageIntro } from "@/components/shared/page-intro";
import { Reveal } from "@/components/shared/reveal";
import { peopleContent } from "@/content/people-content";

export default function IkKenJouPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Ik ken jou!"
        title={peopleContent.title}
        intro={peopleContent.intro}
      />

      <PeopleGrid people={peopleContent.people} />

      {/* Reflection — open, breathing, no box */}
      <section className="max-w-3xl mx-auto space-y-6">
        <Reveal direction="up">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
            Wat hier voor mij uitkomt
          </p>
        </Reveal>
        {peopleContent.reflection.map((paragraph, i) => (
          <motion.p
            key={paragraph}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="border-l-2 border-orange-500/20 pl-6 text-base leading-8 text-neutral-300"
          >
            {paragraph}
          </motion.p>
        ))}
      </section>

      <PagePortal previous="/ideale-stage" next="/anybody-somebody" />
    </PageShell>
  );
}
