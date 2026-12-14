"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowUp, Check, Copy, Download, ExternalLink } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <section id="contact" className="grain-light px-5 py-24 md:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionTitle title={site.contact.headline} />
          <p className="mt-6 font-display text-2xl italic text-mauve md:text-3xl">
            Good work begins with a good conversation.
          </p>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm text-obsidian/70">{site.contact.availability}</p>
              <p className="mt-6 text-lg font-medium">{site.contact.location}</p>
              <a
                href={`mailto:${site.contact.email}`}
                className="mt-2 block font-display text-2xl text-royal hover:text-mauve md:text-3xl"
              >
                {site.contact.email}
              </a>
              <div className="mt-8 flex flex-col items-start gap-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full bg-cosmic px-5 py-3 text-sm font-semibold text-gold hover:bg-royal"
                >
                  {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                  {copied ? "Copied" : "Copy email"}
                </button>
                {site.contact.linkedin ? (
                  <ButtonLink href={site.contact.linkedin} variant="outline" external>
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    View LinkedIn profile
                    <span className="sr-only"> (opens in a new tab)</span>
                  </ButtonLink>
                ) : null}
              </div>
            </div>
            <div className="flex flex-col gap-4 md:items-start">
              <ButtonLink href={site.resumePath} variant="gold" download>
                <Download className="h-4 w-4" aria-hidden />
                Download résumé
              </ButtonLink>
              <ButtonLink href="/#opening" variant="outline">
                <ArrowUp className="h-4 w-4" aria-hidden />
                Back to top
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-royal/15 bg-cosmic px-5 py-10 text-center text-sm text-surface/70 md:px-8">
        <p>© 2026 {site.name}. All rights reserved.</p>
      </footer>
    </>
  );
}
