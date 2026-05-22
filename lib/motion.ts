import type { Variants, Transition } from "motion/react";

// Smooth custom easing curves
export const ease = {
  smooth: [0.22, 1, 0.36, 1] as [number, number, number, number],
  bounce: [0.68, -0.55, 0.265, 1.55] as [number, number, number, number],
  expo: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

// Stagger container variant
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

// Stagger children: fade + slide up
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: ease.smooth },
  },
};

// Reveal from bottom
export const revealUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: ease.smooth },
  },
};

// Reveal from left
export const revealLeft: Variants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: ease.smooth },
  },
};

// Reveal from right
export const revealRight: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: ease.smooth },
  },
};

// Scale up reveal
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: ease.smooth },
  },
};

// Diagonal reveal (for anti-grid)
export const revealDiagonal: Variants = {
  hidden: { opacity: 0, x: -40, y: 40, rotate: -2 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: { duration: 0.9, ease: ease.smooth },
  },
};

// Page transition variants
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 30, filter: "blur(4px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: ease.smooth },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: "blur(4px)",
    transition: { duration: 0.3, ease: ease.smooth },
  },
};

// Staircase menu item variants
export const staircaseItem: Variants = {
  closed: { x: -100, opacity: 0 },
  open: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: ease.expo,
    },
  }),
  exit: (i: number) => ({
    x: 100,
    opacity: 0,
    transition: {
      delay: i * 0.04,
      duration: 0.3,
      ease: ease.smooth,
    },
  }),
};

// Spring transition for interactive elements
export const springTransition: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 25,
};

// Magnetic spring (softer)
export const magneticSpring: Transition = {
  type: "spring",
  stiffness: 150,
  damping: 15,
  mass: 0.1,
};
