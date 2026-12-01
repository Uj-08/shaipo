"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function OpeningLoader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(!reduced);

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    const t = window.setTimeout(() => {
      setVisible(false);
      onDone();
    }, 1600);
    return () => window.clearTimeout(t);
  }, [onDone, reduced]);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center gradient-cosmic"
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.45 }}
      aria-live="polite"
      aria-busy="true"
    >
      <p className="font-display text-4xl text-surface md:text-5xl">{site.name}</p>
      <motion.div
        className="mt-8 h-0.5 w-32 overflow-hidden bg-white/20"
        aria-hidden
      >
        <motion.div
          className="h-full bg-gold"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
}