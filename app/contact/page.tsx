"use client";

import { motion } from "motion/react";
import { PageShell } from "@/components/layout/page-shell";
import { PagePortal } from "@/components/shared/page-portal";
import { CTAButton } from "@/components/shared/cta-button";
import { PageIntro } from "@/components/shared/page-intro";
import { Reveal } from "@/components/shared/reveal";
import { MagneticElement } from "@/components/shared/magnetic-element";
import { OrbitMenu } from "@/components/shared/orbit-menu";
import { SvgDraw } from "@/components/shared/svg-draw";
import { contactContent } from "@/content/contact-content";

export default function ContactPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Contact"
        title={contactContent.title}
        intro={contactContent.intro}
      />

      {/* Open flowing layout — no card boxes */}
      <section className="max-w-3xl space-y-8">
        <Reveal direction="up">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">
              Open voor een afstudeerplek
            </h2>
            <p className="text-base leading-8 text-neutral-300">
              {contactContent.availability}
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.1}>
          <div className="flex flex-col gap-4 sm:flex-row">
            <MagneticElement strength={0.2}>
              <CTAButton href={`mailto:${contactContent.email}`}>
                Mail mij
              </CTAButton>
            </MagneticElement>
            <MagneticElement strength={0.2}>
              <CTAButton
                href={contactContent.linkedinUrl}
                variant="secondary"
                external
              >
                LinkedIn bekijken
              </CTAButton>
            </MagneticElement>
          </div>
        </Reveal>

        {/* Details as stacked dl — no box */}
        <dl className="space-y-6 pt-4 border-t border-white/5">
          {[
            { label: "E-mailadres", value: contactContent.email },
            { label: "LinkedIn", value: contactContent.linkedinLabel },
            { label: "Afsluiter", value: contactContent.closingLine },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">
                {item.label}
              </dt>
              <dd className="mt-2 text-lg font-medium text-white">
                {item.value}
              </dd>
            </motion.div>
          ))}
        </dl>
      </section>

      {/* Orbit menu - solar system contact */}
      <Reveal direction="scale">
        <section className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#0d0d0d] py-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.03)_0%,transparent_70%)]" />
          <div className="relative">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-orange-500 mb-8">
              Neem contact op
            </p>
            <OrbitMenu
              centerLabel="Bas"
              items={[
                { label: "E-mail", href: `mailto:${contactContent.email}`, icon: "✉" },
                { label: "LinkedIn", href: contactContent.linkedinUrl, icon: "in" },
                { label: "Portfolio", href: "/", icon: "◈" },
                { label: "Afstudeerplek", href: "/ideale-stage", icon: "⚡" },
              ]}
            />
          </div>
        </section>
      </Reveal>

      {/* SVG connector to portal */}
      <SvgDraw variant="branch" className="mx-auto max-w-xs opacity-40" />

      <PagePortal previous="/inspiratie-motto" next="/" nextLabel="Terug naar home" />
    </PageShell>
  );
}
