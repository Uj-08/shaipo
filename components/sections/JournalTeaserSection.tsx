import Link from "next/link";
import { journalArticles } from "@/content/journal";
import { sections } from "@/content/site";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

const thinkMeta = sections.find((s) => s.id === "thinking");

export function JournalTeaserSection() {
  return (
    <section id="thinking" className="grain-light px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={thinkMeta?.label ?? "The thinking"} intro={thinkMeta?.intro} />
        <Stagger className="mt-14 grid gap-8 md:grid-cols-2">
          {journalArticles.map((article) => (
            <StaggerItem key={article.slug}>
              <Link
                href={`/thinking/${article.slug}`}
                className="group flex h-full min-h-[320px] flex-col justify-between border border-royal/20 bg-surface p-8 transition hover:border-mauve"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-mauve">
                    {article.category}
                    {article.placeholder && " · Placeholder"}
                  </p>
                  <h3 className="mt-4 font-display text-3xl text-royal group-hover:text-mauve">
                    {article.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-obsidian/75">{article.excerpt}</p>
                </div>
                <span className="mt-8 text-sm font-semibold text-royal">Read →</span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}