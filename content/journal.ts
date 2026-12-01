import type { JournalArticle } from "./types";

export const journalArticles: JournalArticle[] = [
  {
    slug: "authenticity-in-media",
    title: "Authenticity, polish, and what audiences lean toward",
    excerpt:
      "Placeholder editorial — room for perspectives on polished versus authentic content and what it means for brand trust.",
    category: "Consumer psychology",
    placeholder: true,
    body: [
      {
        type: "placeholder",
        label: "Full article forthcoming — replace with your research-led essay on authenticity in Indian media.",
      },
    ],
  },
  {
    slug: "brand-culture",
    title: "Brand culture is behaviour, not decoration",
    excerpt:
      "Placeholder editorial on how internal culture shows up in every touchpoint — and why strategists must read both.",
    category: "Brand culture",
    placeholder: true,
    body: [
      {
        type: "placeholder",
        label: "Draft your perspective on brand culture and stakeholder alignment.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return journalArticles.find((a) => a.slug === slug);
}

export function getAllArticleSlugs(): string[] {
  return journalArticles.map((a) => a.slug);
}