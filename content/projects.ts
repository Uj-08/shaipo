import type { CaseStudy } from "./types";

const ph = (label: string) => ({ type: "placeholder" as const, label });

const assets = {
  kareertrek: "/images/assets/kareertrek",
  turiya: "/images/assets/turiya",
  purplePower:
    "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar",
  harvestmoon: "/images/assets/harvestmoon",
  dilchahata: "/images/assets/dilchahata",
  copywriting: "/images/assets/copywriting",
} as const;

const img = (src: string, alt: string) => ({ src, alt });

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
    cover: img(
      `${assets.kareertrek}/1000461309.jpg`,
      "KareerTrek × Marketscope — brand and content",
    ),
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
      video: {
        src: `${assets.kareertrek}/1000461349.mp4`,
        poster: `${assets.kareertrek}/1000461308.jpg`,
      },
      gallery: [
        img(`${assets.kareertrek}/1000461277.jpg`, "KareerTrek brand identity"),
        img(`${assets.kareertrek}/1000461278.jpg`, "KareerTrek content and campus programme"),
        img(`${assets.kareertrek}/1000461279.jpg`, "KareerTrek brand voice"),
        img(`${assets.kareertrek}/1000461280.jpg`, "KareerTrek digital content"),
        img(`${assets.kareertrek}/1000461281.jpg`, "KareerTrek marketing"),
        img(`${assets.kareertrek}/1000461282.jpg`, "KareerTrek campus outreach"),
        img(`${assets.kareertrek}/1000461283.jpg`, "KareerTrek student engagement"),
        img(`${assets.kareertrek}/1000461284.jpg`, "KareerTrek podcast production"),
        img(`${assets.kareertrek}/1000461285.jpg`, "KareerTrek ambassador programme"),
        img(`${assets.kareertrek}/1000461286.jpg`, "KareerTrek brand assets"),
        img(`${assets.kareertrek}/1000461287.jpg`, "KareerTrek communications"),
        img(`${assets.kareertrek}/1000461308.jpg`, "KareerTrek podcast hosting"),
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
    cover: img(
      `${assets.turiya}/1000461274.jpg`,
      "The House of Turiya — conscious lifestyle brand",
    ),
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
        src: `${assets.turiya}/1000461298.mp4`,
        poster: `${assets.turiya}/1000461300.jpg`,
      },
      gallery: [
        img(`${assets.turiya}/1000461266.jpg`, "Turiya brand storytelling"),
        img(`${assets.turiya}/1000461267.jpg`, "Turiya visual communication"),
        img(`${assets.turiya}/1000461268.jpg`, "Turiya tarot and healing"),
        img(`${assets.turiya}/1000461269.jpg`, "Turiya brand philosophy"),
        img(`${assets.turiya}/1000461270.jpg`, "Turiya creative direction"),
        img(`${assets.turiya}/1000461271.jpg`, "Turiya moodboard"),
        img(`${assets.turiya}/1000461272.jpg`, "Turiya brand assets"),
        img(`${assets.turiya}/1000461273.jpg`, "Turiya lifestyle imagery"),
        img(`${assets.turiya}/1000461275.jpg`, "Turiya intentional living"),
        img(`${assets.turiya}/1000461301.jpg`, "Turiya campaign visual"),
        img(`${assets.turiya}/1000461302.jpg`, "Turiya brand expression"),
        img(`${assets.turiya}/1000461303.jpg`, "Turiya visual language"),
        img(`${assets.turiya}/1000461304.jpg`, "Turiya experiential touchpoints"),
        img(`${assets.turiya}/1000461307.jpg`, "Turiya conscious lifestyle"),
      ],
    },
  },
  {
    slug: "advertising-campaigns",
    index: "03",
    relatedTimelineIds: ["yesu-can", "the-jurni", "rajasthan-studio", "healing-power"],
    title: "Content, Advertising, Campaigns & Copywriting",
    categories: [
      "Campaign Ideation",
      "Copywriting",
      "Print",
      "Brand Identity",
      "On-ground",
    ],
    excerpt:
      "Modular campaign work including women's day advocacy, local brand identity, and festival-led experiential ideas.",
    cover: img(
      `${assets.purplePower}/1000461297.jpg`,
      "Purple for Power — Women's Day campaign",
    ),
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
        img(`${assets.purplePower}/1000461254.jpg`, "Purple for Power — gender equity"),
        img(`${assets.purplePower}/1000461256.jpg`, "Purple for Power — Women's Day"),
        img(`${assets.purplePower}/1000461276.jpg`, "Purple for Power — awareness initiative"),
        img(`${assets.purplePower}/1000461292.jpg`, "Purple for Power — campaign visual"),
        img(`${assets.purplePower}/1000461293.jpg`, "Purple for Power — on-ground"),
        img(`${assets.purplePower}/1000461294.jpg`, "Purple for Power — social creative"),
        img(`${assets.purplePower}/1000461295.jpg`, "Purple for Power — advocacy"),
        img(`${assets.purplePower}/1000461296.jpg`, "Purple for Power — print"),
        img(`${assets.purplePower}/1000461297.jpg`, "Purple for Power — key visual"),
        img(`${assets.purplePower}/1000461305.jpg`, "Purple for Power — campaign asset"),
        img(`${assets.purplePower}/1000461306.jpg`, "Purple for Power — creative"),
        img(`${assets.harvestmoon}/1000461311.jpg`, "The Harvest Moon — Jibhi bakery identity"),
        img(`${assets.harvestmoon}/1000461312.jpg`, "The Harvest Moon — brand identity"),
        img(`${assets.harvestmoon}/1000461313.jpg`, "The Harvest Moon — marketing visuals"),
        img(`${assets.dilchahata}/1000461288.jpg`, "Dil Chahata — campaign"),
        img(`${assets.dilchahata}/1000461289.jpg`, "Dil Chahata — creative"),
        img(`${assets.copywriting}/1000461314.jpg`, "Copywriting — campaign copy"),
        img(`${assets.copywriting}/1000461315.jpg`, "Copywriting — print ad"),
        img(`${assets.copywriting}/1000461316.jpg`, "Copywriting — social copy"),
        img(`${assets.copywriting}/1000461317.jpg`, "Copywriting — brand voice"),
        img(`${assets.copywriting}/1000461318.jpg`, "Copywriting — campaign ideation"),
        img(`${assets.copywriting}/1000461319.jpg`, "Copywriting — messaging"),
        img(`${assets.copywriting}/1000461320.jpg`, "Copywriting — long-form"),
        img(`${assets.copywriting}/1000461321.jpg`, "Copywriting — creative"),
        img(`${assets.copywriting}/1000461322.jpg`, "Copywriting — headline"),
        img(`${assets.copywriting}/1000461323.jpg`, "Copywriting — execution"),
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