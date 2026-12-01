import type { CaseStudy } from "./types";

const ph = (label: string) => ({ type: "placeholder" as const, label });

export const projects: CaseStudy[] = [
  {
    slug: "kareer-trek",
    index: "01",
    relatedTimelineIds: ["kareer-trek"],
    title: "KareerTrek × Marketscope",
    categories: [
      "Brand Strategy",
      "Brand Identity",
      "Brand Voice",
      "Content Strategy",
      "Podcast",
      "Campus Programme",
    ],
    excerpt:
      "End-to-end brand voice, identity, and content architecture for a student-centric career platform — including podcast hosting and a campus ambassador programme built from scratch.",
    cover: {
      src: "/images/placeholders/kareer-trek.svg",
      alt: "Kareer Trek project — replace with key visual",
      placeholder: true,
    },
    narrative: {
      context: [
        {
          type: "prose",
          text: "KareerTrek × Marketscope is a career-focused brand initiative requiring cohesive positioning for a student-centric audience.",
        },
      ],
      challenge: [
        ph("Add the core communication challenge once documented — placeholder"),
      ],
      insight: [
        ph("Add audience research insights — placeholder"),
      ],
      approach: [
        {
          type: "prose",
          text: "Strategic development centred on distinctive voice, structured content, and campus-led growth mechanics rather than one-off creative assets.",
        },
      ],
      creativeIdea: [
        ph("Add central creative platform idea — placeholder"),
      ],
      role: [
        {
          type: "prose",
          text: "Content, Brand Strategy and Business Support (May–September 2026, as stated on résumé).",
        },
        {
          type: "list",
          items: [
            "Shaped brand voice, identity, and communication strategy.",
            "Conceptualised and developed digital content aligned with engagement goals.",
            "Curated and hosted 2 podcast episodes.",
            "Conceptualised and developed the Campus Ambassador Programme from scratch.",
          ],
        },
      ],
      execution: [
        {
          type: "prose",
          text: "Defined ambassador structure, student outreach, intern recruitment, and campus promotional initiatives alongside ongoing content and podcast production.",
        },
      ],
      deliverables: [
        {
          type: "list",
          items: [
            "Brand voice and identity direction",
            "Content strategy and episodes (podcast)",
            "Campus Ambassador Programme framework",
          ],
        },
      ],
      outcomes: [
        ph("Add verified outcomes and learnings — placeholder"),
      ],
    },
    media: {
      pdf: { src: "/resume.pdf", label: "Résumé reference (replace with pitch deck when available)" },
      gallery: [
        {
          src: "/images/placeholders/gallery-1.svg",
          alt: "Campaign visual placeholder 1",
          placeholder: true,
        },
        {
          src: "/images/placeholders/gallery-2.svg",
          alt: "Campaign visual placeholder 2",
          placeholder: true,
        },
        {
          src: "/images/placeholders/gallery-3.svg",
          alt: "Campaign visual placeholder 3",
          placeholder: true,
        },
      ],
    },
    metrics: [
      { label: "Podcast episodes hosted", value: "2", verified: true },
    ],
  },
  {
    slug: "house-of-turiya",
    index: "02",
    relatedTimelineIds: [],
    title: "The House of Turiya",
    categories: [
      "Brand Storytelling",
      "Creative Conceptualisation",
      "Advertising Film",
      "Brand Philosophy",
      "Visual Communication",
    ],
    excerpt:
      "A conscious lifestyle brand focused on tarot and healing — brand storytelling, visual communication, and space for film and campaign assets.",
    cover: {
      src: "/images/placeholders/turiya.svg",
      alt: "House of Turiya — replace with brand key visual",
      placeholder: true,
    },
    narrative: {
      context: [
        {
          type: "prose",
          text: "The House of Turiya is an in-development conscious lifestyle brand at the intersection of tarot, healing, and intentional living.",
        },
      ],
      challenge: [
        ph("Add brand philosophy tension / market challenge — placeholder"),
      ],
      insight: [
        ph("Add audience insight for wellness / spirituality space — placeholder"),
      ],
      approach: [
        {
          type: "prose",
          text: "Story-first brand building: philosophy, visual language, and experiential touchpoints designed to feel curated rather than commodity wellness.",
        },
      ],
      creativeIdea: [
        ph("Add campaign / film creative platform — placeholder"),
      ],
      role: [
        {
          type: "prose",
          text: "Developing brand identity, storytelling, and creative direction (as stated on résumé: conscious lifestyle brand focused on tarot and healing).",
        },
      ],
      execution: [
        ph("Add production and channel detail — placeholder"),
      ],
      deliverables: [
        {
          type: "list",
          items: [
            "Brand philosophy and narrative",
            "Visual communication direction",
            "Advertising film / moodboard placeholders",
          ],
        },
      ],
      outcomes: [
        ph("Add outcomes when available — placeholder"),
      ],
    },
    media: {
      video: {
        src: "",
        poster: "/images/placeholders/turiya-video-poster.svg",
        placeholder: true,
      },
      gallery: [
        {
          src: "/images/placeholders/turiya-g1.svg",
          alt: "Moodboard placeholder",
          placeholder: true,
        },
        {
          src: "/images/placeholders/turiya-g2.svg",
          alt: "Brand asset placeholder",
          placeholder: true,
        },
      ],
    },
  },
  {
    slug: "advertising-campaigns",
    index: "03",
    relatedTimelineIds: ["yesu-can", "the-jurni", "rajasthan-studio", "healing-power"],
    title: "Advertising, Campaigns & Copywriting",
    categories: [
      "Campaign Ideation",
      "Copywriting",
      "Print",
      "Brand Identity",
      "On-ground",
    ],
    excerpt:
      "Modular campaign work including women's day advocacy, local brand identity, and festival-led experiential ideas.",
    cover: {
      src: "/images/placeholders/campaigns.svg",
      alt: "Campaigns collage placeholder",
      placeholder: true,
    },
    narrative: {
      context: [
        {
          type: "prose",
          text: "A cluster of campaign and copy-led initiatives across advocacy, local business, and festival contexts.",
        },
      ],
      challenge: [
        ph("Per-campaign challenges — expand when assets arrive"),
      ],
      insight: [
        ph("Audience insights per campaign — placeholder"),
      ],
      approach: [
        {
          type: "prose",
          text: "Each initiative pairs message clarity with channel-appropriate execution — from gender equity awareness to zero-investment festival experiences.",
        },
      ],
      creativeIdea: [
        {
          type: "list",
          items: [
            "Purple for Power — Women's Day: awareness initiative promoting gender equity.",
            "The Harvest Moon (Jibhi): brand identity and marketing roadmap for a local bakery.",
            "Global Literary Fest / Global Film Festival / Rendezvous 2026: zero-investment tarot experience; full user journey design.",
          ],
        },
      ],
      role: [
        {
          type: "prose",
          text: "Conceptualisation, copy, and campaign leadership across listed initiatives (résumé project list).",
        },
      ],
      execution: [
        ph("Add execution detail per sub-campaign — placeholder"),
      ],
      deliverables: [
        {
          type: "list",
          items: [
            "Campaign concepts and copy",
            "Print / social / on-ground placeholders",
            "Brand identity direction (Harvest Moon)",
          ],
        },
      ],
      outcomes: [
        {
          type: "prose",
          text: "Revenue generated noted for festival tarot experience on résumé — specific figures to be added when verified.",
        },
        ph("Verified metrics — add when documented"),
      ],
    },
    media: {
      gallery: [
        {
          src: "/images/placeholders/camp-1.svg",
          alt: "Print ad placeholder",
          placeholder: true,
        },
        {
          src: "/images/placeholders/camp-2.svg",
          alt: "Campaign visual placeholder",
          placeholder: true,
        },
      ],
    },
  },
  {
    slug: "creative-cultural-leadership",
    index: "04",
    relatedTimelineIds: ["ibtida-marketing", "ibtida-ad", "prakash-jha"],
    title: "Creative & Cultural Leadership",
    categories: [
      "Cultural Leadership",
      "Performing Arts",
      "Film",
      "International Exchange",
    ],
    excerpt:
      "Multidisciplinary creative journey — dance, film, festivals, and leadership experiences that inform strategic and cultural sensitivity in brand work.",
    cover: {
      src: "/images/placeholders/leadership.svg",
      alt: "Cultural leadership placeholder",
      placeholder: true,
    },
    narrative: {
      context: [
        {
          type: "prose",
          text: "Creative leadership shaped through international representation, literary festivals, performing arts excellence, and production discipline.",
        },
      ],
      challenge: [
        {
          type: "prose",
          text: "Connecting cultural depth to professional brand practice without treating arts as disconnected extracurriculars.",
        },
      ],
      insight: [
        {
          type: "prose",
          text: "Discipline, audience empathy, and narrative craft from performance and cultural exchange translate directly into brand storytelling and stakeholder leadership.",
        },
      ],
      approach: [
        {
          type: "prose",
          text: "Frame cultural work as evidence of strategic communication capability — presence, research, and cross-cultural fluency.",
        },
      ],
      creativeIdea: [
        {
          type: "quote",
          text: "Every stage, festival, and frame is practice in holding attention with intention.",
        },
      ],
      role: [
        {
          type: "list",
          items: [
            "India representation — Cracovia Danza Festival, Poland",
            "Cultural Ambassador — Mountain Echoes Literary Festival, Bhutan",
            "USG — Consilium Model UN (GA Affairs & International Press)",
            "Background score contribution — Budhia Singh: Born to Run",
            "Best Dancer Award (2015); 50+ cultural performances",
          ],
        },
      ],
      execution: [
        ph("Add specific production or festival deliverables — placeholder"),
      ],
      deliverables: [
        {
          type: "list",
          items: [
            "Performance and representation documentation (placeholders)",
            "Leadership and press coordination (MUN)",
          ],
        },
      ],
      outcomes: [
        {
          type: "prose",
          text: "Ongoing foundation for brand work that respects culture, audience identity, and long-form narrative.",
        },
      ],
    },
    media: {
      gallery: [
        {
          src: "/images/placeholders/culture-1.svg",
          alt: "Cultural photo placeholder",
          placeholder: true,
        },
        {
          src: "/images/placeholders/culture-2.svg",
          alt: "Performance placeholder",
          placeholder: true,
        },
      ],
    },
    metrics: [
      { label: "Cultural performances", value: "50+", verified: true },
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}