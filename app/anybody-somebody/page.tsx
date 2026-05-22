"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PageShell } from "@/components/layout/page-shell";
import { PagePortal } from "@/components/shared/page-portal";
import { PageIntro } from "@/components/shared/page-intro";
import { Reveal } from "@/components/shared/reveal";
import { SvgDraw } from "@/components/shared/svg-draw";
import { anybodySomebodyContent } from "@/content/anybody-somebody-content";
import { ease } from "@/lib/motion";

export default function AnybodySomebodyPage() {
  const [mode, setMode] = useState<"casual" | "professional">("casual");
  const isCasual = mode === "casual";
  const active = isCasual
    ? anybodySomebodyContent.casual
    : anybodySomebodyContent.professional;

  return (
    <PageShell>
      <PageIntro
        eyebrow="Anybody / Somebody"
        title={anybodySomebodyContent.title}
        intro={anybodySomebodyContent.intro}
      />

      {/* Interactive mode toggle */}
      <Reveal direction="up">
        <section className="relative">
          {/* Toggle switch */}
          <div className="flex items-center justify-center gap-6 mb-12">
            <button
              onClick={() => setMode("casual")}
              className={`text-sm font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                isCasual ? "text-white" : "text-neutral-600 hover:text-neutral-400"
              }`}
            >
              Anybody
            </button>

            <button
              onClick={() => setMode(isCasual ? "professional" : "casual")}
              className="relative h-10 w-20 rounded-full border border-white/10 bg-[#141414] p-1 transition-colors hover:border-orange-500/30"
            >
              <motion.div
                animate={{ x: isCasual ? 0 : 38 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 shadow-[0_0_12px_rgba(249,115,22,0.4)]"
              />
            </button>

            <button
              onClick={() => setMode("professional")}
              className={`text-sm font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                !isCasual ? "text-white" : "text-neutral-600 hover:text-neutral-400"
              }`}
            >
              Somebody
            </button>
          </div>

          {/* Morphing content card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#111]">
            {/* Animated background gradient */}
            <motion.div
              animate={{
                background: isCasual
                  ? "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.02) 0%, transparent 60%)"
                  : "radial-gradient(circle at 70% 50%, rgba(249,115,22,0.06) 0%, transparent 60%)",
              }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            />

            <div className="relative grid lg:grid-cols-2 min-h-[400px]">
              {/* Left: Visual indicator */}
              <div className="relative flex items-center justify-center p-8 lg:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                    transition={{ duration: 0.5, ease: ease.smooth }}
                    className="text-center space-y-6"
                  >
                    {/* Large typography as visual */}
                    <motion.div
                      animate={{
                        letterSpacing: isCasual ? "0.05em" : "0.2em",
                      }}
                      className="relative"
                    >
                      <span className="text-7xl sm:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 select-none">
                        {isCasual ? "A" : "S"}
                      </span>
                      <motion.div
                        animate={{
                          opacity: isCasual ? 0 : 1,
                          scale: isCasual ? 0.8 : 1,
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <div className="h-24 w-24 rounded-full border border-orange-500/20 bg-orange-500/5" />
                      </motion.div>
                    </motion.div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">
                        {active.label}
                      </p>
                      <p className="mt-2 text-lg font-bold text-white">
                        {active.subtitle}
                      </p>
                    </div>

                    {/* Personality bars */}
                    <div className="space-y-3 max-w-xs mx-auto">
                      {[
                        { label: "Formeel", casual: 20, pro: 70 },
                        { label: "Bewust", casual: 40, pro: 85 },
                        { label: "Uitstraling", casual: 35, pro: 80 },
                      ].map((bar) => (
                        <div key={bar.label} className="space-y-1">
                          <div className="flex justify-between text-[10px] text-neutral-500 uppercase tracking-wider">
                            <span>{bar.label}</span>
                            <span>{isCasual ? bar.casual : bar.pro}%</span>
                          </div>
                          <div className="h-1 w-full rounded-full bg-white/5 overflow-hidden">
                            <motion.div
                              animate={{
                                width: `${isCasual ? bar.casual : bar.pro}%`,
                              }}
                              transition={{ duration: 0.6, ease: ease.smooth }}
                              className="h-full rounded-full bg-gradient-to-r from-orange-500/60 to-orange-400/40"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right: Text content */}
              <div className="relative flex items-center border-t lg:border-t-0 lg:border-l border-white/5 p-8 lg:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: ease.smooth }}
                    className="space-y-4"
                  >
                    <p className="text-base leading-8 text-neutral-300">
                      {active.text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <SvgDraw variant="flow" className="mx-auto max-w-sm opacity-30" />

      {/* Conclusion */}
      <Reveal direction="up">
        <section className="max-w-3xl mx-auto">
          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative border-l-2 border-orange-500/30 pl-6 py-2"
          >
            <p className="text-base leading-8 text-neutral-300 italic">
              {anybodySomebodyContent.conclusion}
            </p>
          </motion.blockquote>
        </section>
      </Reveal>

      <PagePortal previous="/ik-ken-jou" next="/waardenvol" />
    </PageShell>
  );
}
