"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionInstant, staggerContainer } from "@/lib/motion";

export function Stagger({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reduced ? undefined : staggerContainer}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={{ once: true, margin: "-8% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const v = motionInstant(!!reduced);
  return (
    <motion.div className={className} variants={v}>
      {children}
    </motion.div>
  );
}