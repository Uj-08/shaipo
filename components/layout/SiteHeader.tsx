"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { sections, site } from "@/content/site";
import { Monogram } from "@/components/ui/Monogram";
import { cn } from "@/lib/cn";

const navItems = sections.filter((s) => ["about", "work", "journey", "contact"].includes(s.id));

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [lockupHidden, setLockupHidden] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const hide = () => setLockupHidden(true);
    const show = () => setLockupHidden(false);
    if (document.documentElement.dataset.introLockup === "hidden") hide();
    window.addEventListener("intro-lockup-hide", hide);
    window.addEventListener("intro-lockup-show", show);
    return () => {
      window.removeEventListener("intro-lockup-hide", hide);
      window.removeEventListener("intro-lockup-show", show);
    };
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 transition-colors duration-300",
          open
            ? "bg-cosmic"
            : solid
              ? "bg-cosmic/95 shadow-sm backdrop-blur-md"
              : "bg-transparent",
        )}
      />
      <div className="relative z-50 px-5 py-4 md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link
          id="site-lockup"
          href="/"
          className={cn(
            "flex items-center gap-3",
            lockupHidden && "invisible",
            solid ? "text-surface" : "text-surface",
          )}
          aria-label="Home"
        >
          <span data-tile className="inline-flex">
            <Monogram className="text-gold" />
          </span>
          <span className="hidden translate-y-[0.18em] font-signature text-2xl leading-none text-surface sm:inline-block">
            {site.name}
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navItems.map((c) => (
            <Link
              key={c.id}
              href={`/#${c.id}`}
              className="text-xs font-semibold uppercase tracking-widest text-surface/85 hover:text-gold"
            >
              {c.nav}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="rounded-full bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-cosmic"
          >
            Talk
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center text-surface md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="fixed inset-0 z-40 overflow-y-auto gradient-cosmic px-6 pb-10 pt-24 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-6">
            {sections.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/#${c.id}`}
                  className="font-display text-3xl text-surface"
                  onClick={() => setOpen(false)}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}