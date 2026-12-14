import type { CampaignSlide, TimelineEntry } from "./types";

const campaignImg = (src: string, alt: string, width: number, height: number): CampaignSlide => ({
  type: "image",
  src,
  alt,
  width,
  height,
});
const campaignVideo = (
  src: string,
  poster: string,
  title: string,
  alt: string,
  width: number,
  height: number,
): CampaignSlide => ({
  type: "video",
  src,
  poster,
  title,
  alt,
  width,
  height,
});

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
    id: "purple-for-power",
    period: "Women's Day",
    title: "Awareness initiative",
    org: "Purple for Power",
    bullets: [
      "Developed a purpose-driven campaign using purple as a visual and symbolic expression of solidarity, resilience and empowerment. Focused on turning Women's Day from a celebratory occasion into a platform for meaningful conversations around women's agency and equality."
    ],
    highlight: "Led an awareness initiative promoting gender equality.",
    kind: "work",
    slides: [
      campaignImg(
        "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar/1000461296.jpg",
        "Purple for Power — The Kind Cart",
        1280,
        720,
      ),
      campaignImg(
        "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar/1000461297.jpg",
        "Purple for Power walkathon",
        1260,
        947,
      ),
    ],
  },
  {
    id: "harvest-moon",
    period: "Jibhi",
    title: "Brand identity and marketing roadmap",
    org: "The Harvest Moon",
    bullets: [
      "A loyalty punch-card: a free pastry after a run of purchases.",
      "In-store workshops, tastings, and seasonal community events.",
      "A push for Google reviews to grow the digital footprint.",
      "Stalls at local markets, festivals, and weekend bazaars.",
    ],
    highlight: "Built the brand identity and marketing roadmap for a local bakery.",
    kind: "work",
    slides: [
      campaignVideo(
        "/images/assets/harvestmoon/1000461310.mp4",
        "/images/assets/harvestmoon/1000461312.jpg",
        "Harvest Moon",
        "Harvest Moon film",
        678,
        848,
      ),
      campaignImg("/images/assets/harvestmoon/1000461312.jpg", "Harvest Moon bakery collage", 1600, 1236),
      campaignImg("/images/assets/harvestmoon/1000461313.jpg", "Harvest Moon marketing visuals", 1600, 1236),
      campaignImg("/images/assets/harvestmoon/1000461311.jpg", "Harvest Moon pitching ideas", 1260, 703),
    ],
  },
  {
    id: "dil-chahta-hai",
    period: "6–11 February",
    title: "Valentine's campaign",
    org: "Dil Chahta Hai?",
    bullets: [
      "Friendship, appreciation, gratitude, and self-love.",
      "An inclusive space to share those feelings.",
      "Developed a Valentine's Day campaign rooted in relatable storytelling, emotional connect and audience engagement, bringing a familiar cultural sentiment into a contemporary brand narrative."
    ],
    highlight: "A four-day campaign to feel, express, and connect.",
    kind: "work",
    slides: [
      campaignImg("/images/assets/dilchahata/1000461288.jpg", "Kya Dil Chahta Hai? lettering", 900, 1600),
      campaignImg("/images/assets/dilchahata/1000461289.jpg", "Kya Dil Chahta Hai? poster", 1062, 1600),
      campaignVideo(
        "/images/assets/dilchahata/1000461290.mp4",
        "/images/assets/dilchahata/1000461289.jpg",
        "Kya Dil Chahta Hai?",
        "Kya Dil Chahta Hai? film",
        478,
        850,
      ),
    ],
  },
  {
    id: "riders-fest",
    period: "Festival",
    title: "On the ground",
    org: "Riders Music Festival",
    bullets: [
      "Supervised at the box office section, ensuring smooth entry and exit for festival attendees.",
      "Managed ticket sales and distribution, ensuring compliance with festival policies and regulations.",
      "Handled customer inquiries and provided assistance to festival goers.",
    ],
    highlight: "Oversaw on-ground activities, coordinated operational requirements and facilitated smooth event execution across festival experiences.",
    kind: "work",
    slides: [
      campaignImg(
        "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar/1000461292.jpg",
        "Riders Music Festival sign",
        1200,
        1600,
      ),
      campaignImg(
        "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar/1000461293.jpg",
        "Riders Music Festival box office",
        1600,
        1200,
      ),
    ],
  },
  {
    id: "p-pop-culture",
    period: "P-Pop Culture",
    title: "Karan Aujla",
    org: "P-Pop Culture",
    bullets: [],
    highlight: "Supervised on-ground event operations, coordinated execution teams and supported seamless audience experiences at a large-scale live music event.",
    kind: "work",
    slides: [
      campaignImg(
        "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar/1000461295.jpg",
        "P-Pop Culture gate with Karan Aujla",
        1280,
        960,
      ),
      campaignImg(
        "/images/assets/campaignsimpactcmoprahladkakkarpurplepowerandkar/1000461294.jpg",
        "P-Pop Culture stage",
        1200,
        1600,
      ),
    ],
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
    image: {
      src: "/images/assets/ibtidakrakowlpjpconsilium/1000467928.jpg",
      alt: "Ibtida dramatic society members at the Hindu College registration desk.",
      placeholder: false,
    },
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
    youtube: { id: "7MUH2NhaKak", title: "Ibtida video" },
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
    image: {
      src: "/images/assets/ibtidakrakowlpjpconsilium/1000467926.jpg",
      alt: "Film crew with a camera on a tripod on location.",
      placeholder: false,
    },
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
    image: "/images/assets/ibtidakrakowlpjpconsilium/1000467930.jpg",
    alt: "Consilium MUN 2016 welcome banner with delegates lined up at the entrance.",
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
    image: "/images/assets/1000467951.jpg",
    alt: "Budhia Singh: Born to Run film poster with a boy running beside a cyclist on a road.",
    narrative:
      "Contributed to the background score of the acclaimed feature film — collaboration at the intersection of story, sound, and cultural narrative.",
  },
];