"use client";

import { useReducedMotion } from "framer-motion";

export function useMotionSafe() {
  const reduced = useReducedMotion();
  return {
    reduced: !!reduced,
    transition: reduced ? { duration: 0.01 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    initial: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  };
}

export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const imageReveal = {
  hidden: { opacity: 0, scale: 1.04, clipPath: "inset(100% 0 0 0)" },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0 0 0)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function motionInstant(reduced: boolean) {
  return reduced
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
  : { hidden: staggerItem.hidden, show: staggerItem.show };
}