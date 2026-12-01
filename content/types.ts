export type ContentBlock =
  | { type: "prose"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] }
  | { type: "placeholder"; label: string };

export type CaseStudySection =
  | "context"
  | "challenge"
  | "insight"
  | "approach"
  | "creativeIdea"
  | "role"
  | "execution"
  | "deliverables"
  | "outcomes";

export const CASE_STUDY_SECTIONS: {
  key: CaseStudySection;
  title: string;
}[] = [
  { key: "context", title: "Project context" },
  { key: "challenge", title: "Brand or communication challenge" },
  { key: "insight", title: "Research and audience insight" },
  { key: "approach", title: "Strategic approach" },
  { key: "creativeIdea", title: "The central creative idea" },
  { key: "role", title: "My role and responsibilities" },
  { key: "execution", title: "Execution" },
  { key: "deliverables", title: "Creative deliverables" },
  { key: "outcomes", title: "Outcomes and learnings" },
];

export const CASE_STUDY_VISIBLE_NAV = [
  { key: "role" as const, title: "My role and responsibilities" },
  { key: "experience" as const, title: "Where I've worked" },
];

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  categories: string[];
  excerpt: string;
  cover: { src: string; alt: string; placeholder?: boolean };
  narrative: Record<CaseStudySection, ContentBlock[]>;
  media?: {
    video?: { src: string; poster?: string; placeholder?: boolean };
    pdf?: { src: string; label: string };
    gallery?: { src: string; alt: string; placeholder?: boolean }[];
  };
  metrics?: { label: string; value: string; verified: boolean }[];
  relatedTimelineIds?: string[];
};

export type TimelineEntry = {
  id: string;
  period: string;
  title: string;
  org: string;
  bullets: string[];
  highlight?: string;
  image?: { src: string; alt: string; placeholder?: boolean };
  kind: "work" | "education" | "achievement";
};

export type JournalArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  body: ContentBlock[];
  placeholder?: boolean;
};

export type BeyondItem = {
  title: string;
  location?: string;
  period?: string;
  image?: string;
  narrative: string;
};