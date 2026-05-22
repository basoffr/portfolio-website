"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, animate } from "motion/react";

type OrbitItem = {
  label: string;
  href: string;
  icon: string;
};

type OrbitMenuProps = {
  items: OrbitItem[];
  centerLabel?: string;
};

export function OrbitMenu({ items, centerLabel = "Contact" }: OrbitMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [activeItem, setActiveItem] = useState<number | null>(null);

  const radius = 140;
  const baseAngle = useMotionValue(0);
  const smoothAngle = useSpring(baseAngle, { stiffness: 80, damping: 20 });

  const ringRotate1 = useTransform(smoothAngle, (v) => v * 0.3);
  const ringRotate2 = useTransform(smoothAngle, (v) => -v * 0.15);

  // Auto-rotate when not hovered or dragging
  useEffect(() => {
    if (hovered || dragging) return;
    const controls = animate(baseAngle, baseAngle.get() + 360, {
      duration: 30,
      repeat: Infinity,
      ease: "linear",
    });
    return () => controls.stop();
  }, [hovered, dragging, baseAngle]);

  // Drag to rotate
  const dragStart = useRef<{ x: number; angle: number } | null>(null);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if ((e.target as HTMLElement).closest("a")) return;
      setDragging(true);
      dragStart.current = { x: e.clientX, angle: baseAngle.get() };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    [baseAngle]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging || !dragStart.current) return;
      const delta = e.clientX - dragStart.current.x;
      baseAngle.set(dragStart.current.angle + delta * 0.5);
    },
    [dragging, baseAngle]
  );

  const handlePointerUp = useCallback(() => {
    setDragging(false);
    dragStart.current = null;
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setActiveItem(null); }}
      className="relative mx-auto flex h-[360px] w-[360px] cursor-grab items-center justify-center select-none sm:h-[400px] sm:w-[400px] active:cursor-grabbing"
    >
      {/* Orbit rings */}
      <motion.div
        style={{ rotate: ringRotate1 }}
        className="absolute h-[280px] w-[280px] rounded-full border border-white/5 sm:h-[320px] sm:w-[320px]"
      />
      <motion.div
        style={{ rotate: ringRotate2 }}
        className="absolute h-[200px] w-[200px] rounded-full border border-orange-500/10 sm:h-[220px] sm:w-[220px]"
      />
      <div className="absolute h-[120px] w-[120px] rounded-full border border-white/[0.03]" />

      {/* Dot grid for globe effect */}
      <DotGrid smoothAngle={smoothAngle} />

      {/* Center orb with pulse */}
      <motion.div
        animate={{
          boxShadow: hovered
            ? "0 0 40px 8px rgba(249,115,22,0.15)"
            : "0 0 20px 4px rgba(249,115,22,0.05)",
        }}
        className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-sm"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-orange-500/10"
        />
        <span className="relative text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
          {centerLabel}
        </span>
      </motion.div>

      {/* Orbiting items */}
      {items.map((item, i) => {
        const itemAngle = (360 / items.length) * i;
        const isActive = activeItem === i;

        return (
          <OrbitItem
            key={item.label}
            item={item}
            index={i}
            itemAngle={itemAngle}
            radius={radius}
            smoothAngle={smoothAngle}
            isActive={isActive}
            onHover={() => setActiveItem(i)}
            onLeave={() => setActiveItem(null)}
          />
        );
      })}

      {/* Hint text */}
      <motion.p
        animate={{ opacity: hovered ? 0 : 0.5 }}
        className="absolute -bottom-2 text-[10px] text-neutral-500 tracking-wider"
      >
        Sleep om te draaien
      </motion.p>
    </div>
  );
}

const DOT_POSITIONS = Array.from({ length: 24 }).map((_, i) => {
  const dotAngle = (360 / 24) * i;
  const r = 110 + (i % 3) * 30;
  return {
    left: `calc(50% + ${Math.cos((dotAngle * Math.PI) / 180) * r}px)`,
    top: `calc(50% + ${Math.sin((dotAngle * Math.PI) / 180) * r}px)`,
  };
});

function DotGrid({ smoothAngle }: { smoothAngle: ReturnType<typeof useSpring> }) {
  const rotate = useTransform(smoothAngle, (v) => v * 0.08);
  return (
    <motion.div style={{ rotate }} className="absolute inset-0">
      {DOT_POSITIONS.map((pos, i) => (
        <div
          key={`dot-${i}`}
          className="absolute h-1 w-1 rounded-full bg-white/[0.04]"
          style={pos}
        />
      ))}
    </motion.div>
  );
}

function OrbitItem({
  item,
  index,
  itemAngle,
  radius,
  smoothAngle,
  isActive,
  onHover,
  onLeave,
}: {
  item: OrbitItem;
  index: number;
  itemAngle: number;
  radius: number;
  smoothAngle: ReturnType<typeof useSpring>;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const x = useTransform(smoothAngle, (angle) => {
    const rad = ((itemAngle + angle) * Math.PI) / 180;
    return Math.cos(rad) * radius;
  });
  const y = useTransform(smoothAngle, (angle) => {
    const rad = ((itemAngle + angle) * Math.PI) / 180;
    return Math.sin(rad) * radius;
  });

  return (
    <motion.a
      href={item.href}
      target={item.href.startsWith("http") ? "_blank" : undefined}
      rel={item.href.startsWith("http") ? "noreferrer noopener" : undefined}
      style={{ x, y }}
      animate={{
        scale: isActive ? 1.2 : 1,
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 pointer-events-auto"
    >
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-full border text-xl transition-all duration-300 ${
          isActive
            ? "border-orange-500/60 bg-orange-500/15 shadow-[0_0_20px_4px_rgba(249,115,22,0.2)]"
            : "border-white/10 bg-[#141414] hover:border-orange-500/40 hover:bg-orange-500/10"
        }`}
      >
        {item.icon}
      </span>
      <motion.span
        animate={{ opacity: isActive ? 1 : 0.6, y: isActive ? -2 : 0 }}
        className="text-[10px] font-medium text-neutral-400 whitespace-nowrap"
      >
        {item.label}
      </motion.span>
    </motion.a>
  );
}
