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

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  categories: string[];
  excerpt: string;
  cover: { src: string; alt: string; placeholder?: boolean };
  narrative: Partial<Record<CaseStudySection, ContentBlock[]>>;
  media?: {
    videos?: {
      src: string;
      poster?: string;
      title: string;
      placeholder?: boolean;
      placement?: "metrics";
    }[];
    slides?: { src: string; alt: string }[];
    gallery?: { src: string; alt: string; placeholder?: boolean }[];
    audio?: { src: string; title: string }[];
    youtube?: { id: string; title: string }[];
  };
  metrics?: { label: string; value: string; verified: boolean }[];
  relatedTimelineIds?: string[];
  copywriting?: { intro: string; slides: CampaignSlide[] };
};

export type CampaignSlide =
  | { type: "image"; src: string; alt: string; width: number; height: number }
  | { type: "video"; src: string; poster: string; title: string; alt: string; width: number; height: number };

export type TimelineEntry = {
  id: string;
  period: string;
  title: string;
  org: string;
  bullets: string[];
  highlight?: string;
  image?: { src: string; alt: string; placeholder?: boolean };
  youtube?: { id: string; title: string };
  slides?: CampaignSlide[];
  kind: "work" | "education" | "achievement";
};

export type BeyondItem = {
  title: string;
  location?: string;
  period?: string;
  image?: string;
  narrative: string;
};