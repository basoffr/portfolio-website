"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { CTAButton } from "@/components/shared/cta-button";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { ease } from "@/lib/motion";

type HeroSectionProps = {
  image: string;
  name: string;
  tagline: string;
  labels: string[];
  note: {
    eyebrow: string;
    title: string;
    text: string;
  };
};

export function HeroSection({
  image,
  name,
  tagline,
  labels,
  note,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [curtainDone, setCurtainDone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -12, y: x * 12 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const nameWords = name.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100vh] overflow-hidden rounded-[2rem] border border-white/5 bg-[#050505]"
    >
      {/* ==================== CINEMATIC CURTAIN REVEAL ==================== */}
      <AnimatePresence>
        {!curtainDone && (
          <>
            {/* Left curtain */}
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: "-100%" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              onAnimationComplete={() => setCurtainDone(true)}
              className="fixed inset-y-0 left-0 z-[100] w-1/2 bg-[#050505]"
            >
              <div className="absolute inset-0 bg-gradient-to-l from-orange-500/10 to-transparent" />
            </motion.div>
            {/* Right curtain */}
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-y-0 right-0 z-[100] w-1/2 bg-[#050505]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent" />
            </motion.div>
            {/* Center flash line */}
            <motion.div
              initial={{ scaleY: 1, opacity: 1 }}
              animate={{ scaleY: 0, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: ease.expo }}
              className="fixed inset-y-0 left-1/2 z-[101] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-orange-500 to-transparent"
            />
          </>
        )}
      </AnimatePresence>

      {/* ==================== AURORA BACKGROUND ==================== */}
      <AuroraBackground className="absolute inset-0">
        <div className="h-full" />
      </AuroraBackground>

      {/* Radial spotlight center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(249,115,22,0.06)_0%,transparent_60%)]" />

      {/* ==================== MAIN CONTENT ==================== */}
      <motion.div
        style={{ y: contentY }}
        className="relative grid min-h-[100vh] items-center gap-10 p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-16"
      >
        {/* Left: Content */}
        <div className="space-y-8">
          {/* Eyebrow with line */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "100%" }}
            transition={{ duration: 1, delay: 1.4, ease: ease.smooth }}
            className="flex items-center gap-4"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1.5, ease: ease.expo }}
              className="h-px w-12 origin-left bg-orange-500"
            />
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.6 }}
              className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500"
            >
              Persoonlijk merkprofiel
            </motion.p>
          </motion.div>

          {/* NAME — word by word with massive scale entrance */}
          <h1 className="overflow-hidden">
            {nameWords.map((word, wi) => (
              <span key={wi} className="mr-[0.3em] inline-block overflow-hidden">
                <motion.span
                  initial={{ y: "120%", rotateX: -80, scale: 0.6, opacity: 0 }}
                  animate={{ y: "0%", rotateX: 0, scale: 1, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: 1.5 + wi * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block text-6xl font-black tracking-tighter text-white sm:text-7xl lg:text-[6rem] xl:text-[7rem]"
                  style={{ transformOrigin: "bottom center", lineHeight: 1 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Tagline with blur reveal */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 2, ease: ease.smooth }}
            className="max-w-xl text-lg leading-8 text-neutral-400"
          >
            {tagline}
          </motion.p>

          {/* Labels with elastic bounce */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            className="flex flex-wrap gap-3"
          >
            {labels.map((label, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                  delay: 2.3 + i * 0.12,
                  type: "spring",
                  stiffness: 400,
                  damping: 15,
                }}
                className="rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-400"
              >
                {label}
              </motion.li>
            ))}
          </motion.ul>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.8 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <CTAButton href="/ideale-stage">Bekijk mijn ideale stage</CTAButton>
            <CTAButton href="/contact" variant="secondary">
              Ga naar contact
            </CTAButton>
          </motion.div>
        </div>

        {/* ==================== RIGHT: 3D TILT IMAGE ==================== */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[28rem] perspective-[1200px]"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: "spring", stiffness: 80, damping: 12 }}
            className="relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Glow ring behind image */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 60px 20px rgba(249,115,22,0.08)",
                  "0 0 80px 30px rgba(249,115,22,0.15)",
                  "0 0 60px 20px rgba(249,115,22,0.08)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-4 rounded-[1.5rem]"
            />

            {/* Image container */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] border border-white/10">
              <motion.div style={{ scale: imageScale }} className="h-full w-full">
                <Image
                  src={image}
                  alt="Portret van Bas Offringa"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover"
                  priority
                />
              </motion.div>
              {/* Cinematic gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
            </div>

            {/* Floating note card - elevated with depth */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 2.5, type: "spring", stiffness: 200 }}
              className="absolute -bottom-8 -left-6 z-20 max-w-[280px] rounded-xl border border-white/10 bg-[#0d0d0d]/95 p-5 shadow-2xl backdrop-blur-md sm:-left-12"
              style={{ transform: "translateZ(60px)" }}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-orange-500">
                {note.eyebrow}
              </p>
              <h2 className="mt-2 text-sm font-bold leading-6 text-white">
                {note.title}
              </h2>
              <p className="mt-2 text-xs leading-5 text-neutral-400">
                {note.text}
              </p>
            </motion.div>

            {/* Decorative floating elements for depth */}
            <motion.div
              animate={{ y: [-5, 5, -5], rotate: [0, 3, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-1/4 h-3 w-3 rounded-full border border-orange-500/40 bg-orange-500/10"
              style={{ transform: "translateZ(80px)" }}
            />
            <motion.div
              animate={{ y: [5, -5, 5], rotate: [0, -2, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 bottom-1/3 h-2 w-2 rounded-full bg-orange-500/20"
              style={{ transform: "translateZ(100px)" }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ==================== SCROLL INDICATOR ==================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-orange-500/50 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
