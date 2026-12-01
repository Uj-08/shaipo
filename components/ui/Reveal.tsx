"use client";

import { motion } from "framer-motion";
import { useMotionSafe } from "@/lib/motion";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { initial, visible, transition, reduced } = useMotionSafe();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ ...transition, delay }}
    >
      {children}
    </motion.div>
  );
}