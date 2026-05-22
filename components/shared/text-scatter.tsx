"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type TextScatterProps = {
  text: string;
  className?: string;
};

export function TextScatter({ text, className }: TextScatterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const words = text.split(" ");

  return (
    <div ref={ref} className={`${className ?? ""}`}>
      <p className="flex flex-wrap justify-center gap-x-[0.3em] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
        {mounted ? (
          words.map((word, wi) => (
            <span key={wi} className="inline-flex">
              {word.split("").map((char, ci) => {
                const globalIndex = text.indexOf(word) + ci;
                return (
                  <ScatterChar
                    key={`${wi}-${ci}`}
                    char={char}
                    index={globalIndex}
                    total={text.length}
                    scrollYProgress={scrollYProgress}
                  />
                );
              })}
            </span>
          ))
        ) : (
          <span className="opacity-0">{text}</span>
        )}
      </p>
    </div>
  );
}

function ScatterChar({
  char,
  index,
  total,
  scrollYProgress,
}: {
  char: string;
  index: number;
  total: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const seed = index / total;
  const scatterX = Math.sin(seed * Math.PI * 4) * 150;
  const scatterY = Math.cos(seed * Math.PI * 3) * 100;
  const scatterRotate = Math.sin(seed * Math.PI * 6) * 60;

  const x = useTransform(scrollYProgress, [0, 0.8], [scatterX, 0]);
  const y = useTransform(scrollYProgress, [0, 0.8], [scatterY, 0]);
  const rotate = useTransform(scrollYProgress, [0, 0.8], [scatterRotate, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  return (
    <motion.span
      style={{ x, y, rotate, opacity }}
      className="inline-block"
    >
      {char}
    </motion.span>
  );
}
