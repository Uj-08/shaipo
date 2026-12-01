import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllArticleSlugs, getArticleBySlug } from "@/content/journal";
import { ContentBlocks } from "@/components/case-study/ContentBlocks";
import { ArrowLeft } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} — The Thinking`,
    description: article.excerpt,
  };
}

export default async function ThinkingPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="min-h-screen grain-light px-5 py-28 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/#thinking"
          className="inline-flex items-center gap-2 text-sm text-mauve hover:text-royal"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          The Thinking
        </Link>
        <p className="mt-10 text-xs font-bold uppercase tracking-widest text-mauve">
          {article.category}
          {article.placeholder && " · Placeholder"}
        </p>
        <h1 className="mt-4 font-display text-4xl text-royal md:text-5xl">{article.title}</h1>
        <p className="mt-6 text-lg text-obsidian/75">{article.excerpt}</p>
        <div className="mt-12 border-t border-royal/15 pt-10">
          <ContentBlocks blocks={article.body} />
        </div>
      </div>
    </article>
  );
}