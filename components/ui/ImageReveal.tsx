"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { imageReveal } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  sizes?: string;
  priority?: boolean;
};

export function ImageReveal({
  src,
  alt,
  className,
  aspectClass = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, 40vw",
  priority,
}: Props) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={cn("relative overflow-hidden", aspectClass, className)}>
        <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} priority={priority} />
      </div>
    );
  }

  return (
    <motion.div
      className={cn("relative overflow-hidden", aspectClass, className)}
      variants={imageReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} priority={priority} />
    </motion.div>
  );
}