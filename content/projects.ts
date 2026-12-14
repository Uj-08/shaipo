import type { CampaignSlide, CaseStudy } from "./types";

const ph = (label: string) => ({ type: "placeholder" as const, label });

const assets = {
  kareertrek: "/images/assets/kareertrek",
  turiya: "/images/assets/turiya",
  purplePower:
    "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar",
} as const;

const img = (src: string, alt: string) => ({ src, alt });

const copySlide = (file: string, alt: string, width: number, height: number): CampaignSlide => ({
  type: "image",
  src: `/images/assets/copywriting/${file}`,
  alt,
  width,
  height,
});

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
      videos: [
        {
          src: `${assets.kareertrek}/1000461349.mp4`,
          poster: `${assets.kareertrek}/1000461308.jpg`,
          title: "Podcast",
          placement: "metrics",
        },
        {
          src: `${assets.kareertrek}/cropped.mov`,
          poster: `${assets.kareertrek}/cropped-poster.jpg`,
          title: "Film / motion",
        },
      ],
      gallery: [
        img(`${assets.kareertrek}/1000461281.jpg`, "KareerTrek marketing"),
        img(`${assets.kareertrek}/1000461282.jpg`, "KareerTrek campus outreach"),
        img(`${assets.kareertrek}/1000461287.jpg`, "KareerTrek communications"),
        img(`${assets.kareertrek}/1000461286.jpg`, "KareerTrek brand assets"),
        img(`${assets.kareertrek}/1000461280.jpg`, "KareerTrek digital content"),
        img(`${assets.kareertrek}/1000461285.jpg`, "KareerTrek ambassador programme"),
        img(`${assets.kareertrek}/1000461284.jpg`, "KareerTrek podcast production"),
        img(`${assets.kareertrek}/1000461278.jpg`, "KareerTrek content and campus programme"),
        img(`${assets.kareertrek}/1000461277.jpg`, "KareerTrek brand identity"),
        img(`${assets.kareertrek}/1000461279.jpg`, "KareerTrek brand voice"),
        img(`${assets.kareertrek}/1000461283.jpg`, "KareerTrek student engagement"),
        // img(`${assets.kareertrek}/1000461308.jpg`, "KareerTrek podcast hosting"),
      ],
    },
    metrics: [
      { label: "Podcast episodes hosted", value: "2", verified: true },
    ],
  },
  {
    slug: "house-of-turiya",
    index: "02",
    relatedTimelineIds: ["house-of-turiya"],
    title: "The House of Turiya",
    categories: [
      "Brand Storytelling",
      "Creative Conceptualisation",
      "Advertising Film",
      "Brand Philosophy",
      "Visual Communication",
    ],
    excerpt:
      "A conscious lifestyle brand founded by Shairee Sinha, focused on tarot and healing. Brand storytelling, visual communication, and the advertising film.",
    cover: img(
      `${assets.turiya}/1000461307.jpg`,
      "The House of Turiya — conscious lifestyle brand",
    ),
    narrative: {
      context: [
        {
          type: "prose",
          text: "The House of Turiya is a conscious lifestyle brand founded by Shairee Sinha, in development at the intersection of tarot, healing, and intentional living.",
        },
      ],
      challenge: [
        ph("Add brand philosophy tension / market challenge — placeholder"),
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
          text: "Founded the brand and lead its identity, storytelling, and creative direction (as stated on résumé: conscious lifestyle brand focused on tarot and healing).",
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
      videos: [
        {
          src: `${assets.turiya}/1000461298.mp4`,
          poster: `${assets.turiya}/1000461300.jpg`,
          title: "Film / motion",
        },
      ],
      slides: Array.from({ length: 23 }, (_, i) => ({
        src: `${assets.turiya}/brand/${String(i + 1).padStart(2, "0")}.jpg`,
        alt: `The House of Turiya brand deck, page ${i + 1}`,
      })),
      gallery: [
        img(`${assets.turiya}/1000461266.jpg`, "Turiya brand storytelling"),
      ],
      audio: [
        { src: "/images/assets/turiya/adsradio/1000466537.mp3", title: "Mystical Forecast" },
        { src: "/images/assets/turiya/adsradio/1000466544.mp3", title: "Message from the Universe" },
      ],
      youtube: [{ id: "xJ7Cbiiiqu4", title: "Video ad" }],
    },
  },
  {
    slug: "advertising-campaigns",
    index: "03",
    relatedTimelineIds: [
      "purple-for-power",
      "harvest-moon",
      "dil-chahta-hai",
      "riders-fest",
      "p-pop-culture",
    ],
    title: "Content, Campaigns & Events",
    categories: [
      "Campaign Ideation",
      "Copywriting",
      "Print",
      "Brand Identity",
      "On-ground",
    ],
    excerpt:
      "Purple for Power, The Harvest Moon bakery, Dil Chahta Hai?, Riders Music Festival, and Karan Aujla’s P-Pop Culture.",
    cover: img(
      "/images/assets/1000461305.jpg",
      "Shairee Sinha at the Impact CMO 40 Under Forty 2026 wall",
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
            "Dil Chahta Hai?: a four-day campaign to feel, express, and connect.",
            "Riders Music Festival, on the ground.",
            "Karan Aujla’s P-Pop Culture.",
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
  },
  {
    slug: "creative-cultural-leadership",
    index: "04",
    relatedTimelineIds: ["ibtida-marketing", "ibtida-ad", "prakash-jha"],
    title: "Copywriting & Creative Leadership",
    categories: [
      "Cultural Leadership",
      "Performing Arts",
      "Film",
      "International Exchange",
    ],
    excerpt:
      "Multidisciplinary creative journey — dance, film, festivals, and leadership experiences that inform strategic and cultural sensitivity in brand work.",
    cover: img(
      "/images/assets/ibtidakrakowlpjpconsilium/1000467932.jpg",
      "Shairee Sinha during the 16th Court Dance Festival, Kraków, 2015",
    ),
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
    copywriting: {
      intro:
        "From campaign concepts to compelling copy, a collection of ideas built to catch attention, spark conversations and make brands memorable.",
      slides: [
        copySlide("1000468002.jpg", "Brief · HBO. Color should not decide if the casting is right.", 1256, 1251),
        copySlide("1000461314.jpg", "Ad · Magic has no color.", 1536, 1024),
        copySlide("1000461315.jpg", "Ad · The wand chooses the wizard. Not their color.", 1406, 768),
        copySlide("1000467991.jpg", "Brief · Porsche. Rewrite three existing ads.", 1260, 908),
        copySlide("1000461316.jpg", "Ad · PORS Shhh. Quiet fast.", 1024, 1536),
        copySlide("1000461317.jpg", "Ad · Quiet fast.", 1131, 1600),
        copySlide("1000467993.jpg", "Brief · Nokia 3310.", 1260, 1151),
        copySlide("1000461318.jpg", "Ad · Experience ground-breaking battery life.", 1131, 1600),
        copySlide("1000461319.jpg", "Ad · It’s not the phone that breaks. It’s the ground.", 1254, 1254),
        copySlide("1000461320.jpg", "Ad · Screen time? Easier on your eyes.", 1587, 2245),
        copySlide("1000468006.jpg", "Brief · War and conflict.", 1260, 1489),
        copySlide("1000461321.jpg", "Ad · The Warhead.", 1054, 1492),
        copySlide("1000461322.jpg", "Ad · We survived a virus. Can we survive ourselves?", 1536, 1024),
        copySlide("1000468014.jpg", "Brief · A hobby.", 1260, 839),
        copySlide("1000461323.jpg", "Ad · Imagine walking but with music.", 1080, 1080),
      ],
    },
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}