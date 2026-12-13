"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { site } from "@/content/site";
import { Monogram } from "@/components/ui/Monogram";

type Pose = { x: number; y: number; scale: number; nameOpacity: number };

const HOLD_SCALE = 1.5;
const FLY_MS = 750;
const ease = [0.22, 1, 0.36, 1] as const;

function hideHeaderLockup() {
  document.documentElement.dataset.introLockup = "hidden";
}

function showHeaderLockup() {
  document.documentElement.removeAttribute("data-intro-lockup");
}

/** Where the scaled lockup must translate so its tile lands on the header tile. */
function measureFlight(wrap: HTMLElement): Pose | null {
  const tile = wrap.querySelector<HTMLElement>("[data-tile]");
  const target = document.querySelector<HTMLElement>("#site-lockup [data-tile]");
  if (!tile || !target) return null;

  const visual = wrap.getBoundingClientRect();
  const width = wrap.offsetWidth;
  const height = wrap.offsetHeight;
  const boxLeft = visual.left + (visual.width - width) / 2;
  const boxTop = visual.top + (visual.height - height) / 2;
  const tileRect = tile.getBoundingClientRect();
  const pointX = width / 2 + (tileRect.left - boxLeft - width / 2) / HOLD_SCALE;
  const pointY = height / 2 + (tileRect.top - boxTop - height / 2) / HOLD_SCALE;
  const targetRect = target.getBoundingClientRect();
  const narrow = window.matchMedia("(max-width: 639px)").matches;

  return {
    x: targetRect.left - boxLeft - pointX,
    y: targetRect.top - boxTop - pointY,
    scale: 1,
    nameOpacity: narrow ? 0 : 1,
  };
}

function Lockup({
  row,
  pose,
  instant,
  lockupRef,
}: {
  row: boolean;
  pose: Pose;
  instant: boolean;
  lockupRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <motion.div
      ref={lockupRef}
      className={row ? "flex w-max items-center gap-3" : "flex w-max flex-col items-center gap-4"}
      initial={false}
      animate={{ x: pose.x, y: pose.y, scale: pose.scale }}
      transition={instant ? { duration: 0 } : { duration: FLY_MS / 1000, ease }}
    >
      <span data-tile className="inline-flex">
        <Monogram className="text-gold" />
      </span>
      <motion.span
        animate={{ opacity: pose.nameOpacity }}
        transition={instant ? { duration: 0 } : { duration: FLY_MS / 1000, ease }}
        className={
          row
            ? "relative top-[0.18em] font-signature text-2xl leading-none text-surface"
            : "font-signature text-2xl leading-none text-surface"
        }
      >
        {site.name}
      </motion.span>
    </motion.div>
  );
}

export function OpeningLoader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const lockupRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(true);
  const [row, setRow] = useState(false);
  const [pose, setPose] = useState<Pose>({ x: 0, y: 0, scale: HOLD_SCALE, nameOpacity: 1 });
  const [instant, setInstant] = useState(true);
  const [backdrop, setBackdrop] = useState(1);
  const [flying, setFlying] = useState(false);

  useEffect(() => {
    // This hook's state stays null after SSR, so waiting on it never starts the intro.
    const prefersReduced =
      reduced === null
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : reduced;
    if (prefersReduced) {
      onDoneRef.current();
      setMounted(false);
      return;
    }

    hideHeaderLockup();
    const hold = window.setTimeout(() => {
      setRow(true);
      setFlying(true);
    }, 700);

    return () => {
      window.clearTimeout(hold);
      showHeaderLockup();
    };
  }, [reduced]);

  useLayoutEffect(() => {
    if (!flying) return;
    const wrap = lockupRef.current;
    const target = wrap ? measureFlight(wrap) : null;
    if (!target) {
      setBackdrop(0);
      onDoneRef.current();
      showHeaderLockup();
      window.setTimeout(() => setMounted(false), 450);
      return;
    }
    setInstant(false);
    setPose(target);
    setBackdrop(0);
    onDoneRef.current();

    const onResize = () => {
      const nextWrap = lockupRef.current;
      const next = nextWrap ? measureFlight(nextWrap) : null;
      if (next) setPose(next);
    };
    window.addEventListener("resize", onResize);

    const done = window.setTimeout(() => {
      showHeaderLockup();
      setMounted(false);
    }, FLY_MS);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(done);
    };
  }, [flying]);

  if (reduced || !mounted) return null;

  return (
    <div className="fixed inset-0 z-[80]" aria-live="polite" aria-busy="true">
      <motion.div
        className="absolute inset-0 gradient-cosmic"
        initial={false}
        animate={{ opacity: backdrop }}
        transition={{ duration: 0.45, ease }}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <Lockup row={row} pose={pose} instant={instant} lockupRef={lockupRef} />
      </div>
    </div>
  );
}
