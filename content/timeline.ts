import type { TimelineEntry } from "./types";

const journeyImg = (id: string) => ({
  src: `/images/journey/${id}.svg`,
  alt: `${id} — replace with photo or logo`,
  placeholder: true,
});

export const timeline: TimelineEntry[] = [
  {
    id: "aaft-ma",
    period: "2025–27",
    title: "MA, Advertising & Brand Communication",
    org: "AAFT University",
    bullets: ["Pursuing advanced study in advertising and brand communication."],
    highlight: "Deepening craft in advertising, brand communication, and strategic storytelling.",
    kind: "education",
    image: {
      src: "/images/journey/aaft-university.webp",
      alt: "AAFT University logo",
      placeholder: false,
    },
  },
  {
    id: "kareer-trek",
    period: "May–Sept 2026",
    title: "Content, Brand Strategy and Business Support",
    org: "KareerTrek × Marketscope",
    bullets: [
      "Shaped brand voice, identity, and communication strategy for a distinctive, student-centric positioning.",
      "Conceptualised digital content aligned with brand objectives and engagement goals.",
      "Curated and hosted 2 podcast episodes; drove thematic direction and audience-focused conversations.",
      "Conceptualised and developed the Campus Ambassador Programme from scratch.",
    ],
    highlight:
      "Owned brand voice, podcast hosting, and campus ambassador programme from the ground up.",
    kind: "work",
    image: {
      src: "/images/assets/kareertrek/1000461308.jpg",
      alt: "KareerTrek × Marketscope",
    },
  },
  {
    id: "house-of-turiya",
    period: "In development",
    title: "Founder: brand identity, storytelling, and creative direction",
    org: "The House of Turiya",
    bullets: [
      "Shaping brand identity, storytelling, and creative direction.",
      "Building the brand story first: philosophy, visual language, and experiential touchpoints.",
      "Developing brand philosophy and narrative around tarot, healing, and intentional living.",
      "Directing visual communication, including the advertising film.",
    ],
    highlight: "Building The House of Turiya-Crafting a modern approach to spirituality self-awareness and holistic well-being.",
    kind: "work",
    image: {
      src: "/images/assets/turiya/1000461275.jpg",
      alt: "The House of Turiya",
    },
  },
  {
    id: "yesu-can",
    period: "Jun–Sept 2024",
    title: "Content Writer",
    org: "YesuCan Write",
    bullets: [
      "Developed content strategy aligned with brand positioning and long-term communication objectives.",
      "Translated brand narratives into SEO-led articles and platform-specific social content.",
      "Coordinated freelance writers for consistent messaging and editorial quality.",
    ],
    highlight: "SEO-led content and freelance coordination across brand narratives.",
    kind: "work",
    image: journeyImg("yesu-can"),
  },
  {
    id: "healing-power",
    period: "2022–23",
    title: "Content Writing",
    org: "The Healing Power",
    bullets: [
      "Developed content strategy aligned with the brand's positioning and communication objectives.",
    ],
    highlight: "Content strategy aligned to wellness brand positioning.",
    kind: "work",
    image: journeyImg("healing-power"),
  },
  {
    id: "rajasthan-studio",
    period: "May–July 2022",
    title: "Content Writer and Proofreader",
    org: "Rajasthan Studio",
    bullets: [
      "Developed brand-aligned content for international clients across wellness, lifestyle, finance, and technology.",
      "Adapted messaging to diverse brand voices and audience profiles.",
      "Ensured editorial quality and content readiness for publication.",
    ],
    highlight: "International clients across wellness, lifestyle, finance, and technology.",
    kind: "work",
    image: journeyImg("rajasthan-studio"),
  },
  {
    id: "the-jurni",
    period: "May–June 2021",
    title: "Content Writer & Social Media Manager (Part Time)",
    org: "The Jurni",
    bullets: [
      "Managed digital brand communication across Instagram, Facebook, and Twitter.",
      "Developed audience-centric content to strengthen brand visibility.",
      "Leveraged Quora as an organic content channel to expand reach.",
    ],
    highlight: "Cross-platform social voice and organic reach on Quora.",
    kind: "work",
    image: journeyImg("the-jurni"),
  },
  {
    id: "ibtida-marketing",
    period: "2019–2020",
    title: "Core Member — Media & Marketing",
    org: "Ibtida, Hindu College",
    bullets: [
      "Conceptualised and executed marketing initiatives for theatre festivals.",
      "Coordinated brand partnerships and promotional activities.",
      "Supported integrated campaign execution across promotional and on-ground touchpoints.",
    ],
    highlight: "Theatre festival marketing and on-ground promotional campaigns.",
    kind: "work",
    image: journeyImg("ibtida-marketing"),
  },
  {
    id: "hindu-english",
    period: "2018–2021",
    title: "B.A. English Honours",
    org: "Hindu College, University of Delhi",
    bullets: [],
    highlight: "Literature, criticism, and narrative craft at the core of my strategic voice.",
    kind: "education",
    image: {
      src: "/images/journey/hindu-college.svg",
      alt: "Hindu College logo",
      placeholder: false,
    },
  },
  {
    id: "ibtida-ad",
    period: "2018–2019",
    title: "Assistant Director (Screenplay)",
    org: "Ibtida",
    bullets: [
      "Coordinated creative production across screenplay, set design, lighting, and stage execution.",
      "Translated creative concepts into cohesive live experiences.",
    ],
    highlight: "Live production — screenplay, set, lighting, and stage.",
    kind: "work",
    image: journeyImg("ibtida-ad"),
  },
  {
    id: "prakash-jha",
    period: "Dec 2017",
    title: "Assistant Director (Screenplay)",
    org: "Prakash Jha Productions",
    bullets: [
      "Supported documentary-style film production through research-oriented interviews and on-ground coordination.",
      "Assisted with production logistics for the creative team.",
    ],
    highlight: "Documentary production — research interviews and on-ground coordination.",
    kind: "work",
    image: journeyImg("prakash-jha"),
  },
  {
    id: "millennium-school",
    period: "School",
    title: "CBSE Humanities",
    org: "The Millennium School, Noida",
    bullets: ["Class 12: 96%", "Class 10: 9.6 CGPA"],
    highlight: "Class 12: 96% · Class 10: 9.6 CGPA",
    kind: "education",
    image: {
      src: "/images/journey/millennium-school.png",
      alt: "The Millennium School logo",
      placeholder: false,
    },
  },
];

export function getTimelineEntriesForProject(ids: string[]): TimelineEntry[] {
  return ids
    .map((id) => timeline.find((e) => e.id === id))
    .filter((e): e is TimelineEntry => e !== undefined);
}

export const beyondHighlights = [
  {
    title: "Cracovia Danza Festival",
    location: "Poland",
    image: "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar/1000461254.jpg",
    alt: "Dancers in traditional dress on an outdoor stage.",
    narrative:
      "Represented India at the Cracovia Danza Festival, organised by Ballet Cracovia Danza — international cultural representation that deepens my sensitivity to narrative, performance, and audience experience.",
  },
  {
    title: "Mountain Echoes Literary Festival",
    location: "Bhutan",
    image: "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar/1000461256.jpg",
    alt: "Shairee Sinha with a group on a cultural visit.",
    narrative:
      "Served as Cultural Ambassador at Mountain Echoes — literary and cultural exchange that informs how I read audiences, identity, and storytelling across borders.",
  },
  {
    title: "Consilium Model United Nations",
    location: "2016–17",
    image: "/images/assets/headshots/1000461328.jpg",
    alt: "Shairee Sinha speaking at a podium beneath a UN sign.",
    narrative:
      "Under Secretary-General (General Assembly Affairs and International Press) — leadership in coordination, communication, and high-stakes stakeholder environments.",
  },
  {
    title: "Performing Arts",
    location: "India",
    image: "/images/assets/headshots/1000463939.jpg",
    alt: "A cultural celebration with a large group in festive dress.",
    narrative:
      "Recipient of the Best Dancer Award (2015) at The Millennium School Noida; 50+ cultural performances. Ballet and jazz training shapes discipline, presence, and creative rigour.",
  },
  {
    title: "Film — Budhia Singh: Born to Run",
    narrative:
      "Contributed to the background score of the acclaimed feature film — collaboration at the intersection of story, sound, and cultural narrative.",
  },
];