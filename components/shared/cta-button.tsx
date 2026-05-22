"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { springTransition } from "@/lib/motion";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  external?: boolean;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
}: CTAButtonProps) {
  const className =
    variant === "secondary"
      ? "border border-neutral-700 bg-transparent text-neutral-200 hover:border-orange-500 hover:text-orange-400"
      : variant === "light"
        ? "border border-white/20 bg-white text-black hover:bg-orange-500 hover:text-black hover:border-orange-500"
        : "border border-orange-500 bg-orange-500 text-black hover:bg-orange-400 hover:border-orange-400";

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={springTransition}
      className="inline-block"
    >
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors duration-300 ${className}`}
      >
        {children}
        <span className="text-current">→</span>
      </Link>
    </motion.div>
  );
}
