"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/content/projects";
import { sectionCopy } from "@/content/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ArrowUpRight } from "lucide-react";
import { staggerItem } from "@/lib/motion";
import { SectionFade } from "@/components/motion/SectionFade";

const fullPortrait = new Set(["advertising-campaigns", "creative-cultural-leadership"]);

export function WorkIndexSection() {
  const reduced = useReducedMotion();

  return (
    <SectionFade id="work" className="gradient-cosmic px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={sectionCopy.work.title} dark />
        <ul className="mt-16 divide-y divide-surface/10 border-t border-gold/20">
          {projects.map((p, i) => (
            <motion.li
              key={p.slug}
              className="group"
              initial={reduced ? false : staggerItem.hidden}
              whileInView={reduced ? undefined : staggerItem.show}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                href={`/work/${p.slug}`}
                className="grid gap-6 py-10 md:grid-cols-12 md:items-center"
              >
                <span className="font-display text-4xl text-gold md:col-span-2 md:text-6xl">
                  {p.index}
                </span>
                <div className="md:col-span-6">
                  <h3 className="font-display text-3xl text-surface transition group-hover:text-gold md:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-surface/65">{p.excerpt}</p>
                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                    {p.categories.slice(0, 4).map((c) => (
                      <span key={c} className="text-[10px] uppercase tracking-wider text-mauve">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="hidden md:col-span-3 md:block">
                  {fullPortrait.has(p.slug) ? (
                    <img
                      src={p.cover.src}
                      alt={p.cover.alt}
                      className="ml-auto block h-auto max-h-80 w-auto max-w-full rounded-sm ring-1 ring-surface/10 transition duration-500 group-hover:scale-[1.03] group-hover:ring-gold/50"
                    />
                  ) : (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface/5 ring-1 ring-surface/10 transition duration-500 group-hover:scale-[1.03] group-hover:ring-gold/50">
                      <Image
                        src={p.cover.src}
                        alt={p.cover.alt}
                        fill
                        className="object-cover opacity-85"
                        sizes="280px"
                      />
                    </div>
                  )}
                </div>
                <span className="flex items-center justify-end text-gold md:col-span-1">
                  <ArrowUpRight className="h-8 w-8 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </SectionFade>
  );
}