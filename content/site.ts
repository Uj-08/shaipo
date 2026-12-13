export const site = {
  name: "Shairee Sinha",
  title: "Shairee Sinha — Brand Strategy & Creative Communication",
  description:
    "Brand communication and strategy professional at the intersection of storytelling, consumer psychology, and creative execution.",
  hello: "Hello, I'm Shairee",
  credentialsLine:
    "MA Advertising & Brand Communication (pursuing), AAFT · Brand communication & creative content",
  tagline: "At the intersection of strategy, storytelling and human behaviour.",
  supportingLine:
    "I build brands with meaning, craft narratives with intention, and turn ideas into experiences.",
  roles: [
    "Brand Solutions",
    "Brand Consulting",
    "Client Servicing",
    "Key Account Management",
    "Brand & Communication Strategy",
  ],
  profileTitle: "Brand Communication and Strategy · Creative Content",
  profileSummary:
    "I am a multidisciplinary brand and creative professional who combines storytelling, strategic thinking, and hands-on execution to develop brand identities, conceptualise campaigns, manage stakeholders, and deliver engaging digital and on-ground experiences.",
  themes: [
    "Strategic thinking",
    "Brand conceptualisation",
    "Creative leadership",
    "Consumer psychology",
    "Storytelling",
    "Research and cultural insights",
    "Human behaviour",
    "Cross-disciplinary creative experience",
  ],
  skills: [
    { label: "Content Strategy", icon: "file-text" },
    { label: "Brand Building", icon: "sparkles" },
    { label: "Creative Visualisation", icon: "eye" },
    { label: "Campaign Ideation", icon: "lightbulb" },
    { label: "Storytelling", icon: "book-open" },
    { label: "SEO Writing", icon: "search" },
    { label: "Canva", icon: "palette" },
  ],
  stats: [
    { value: "8+", label: "Professional roles", detail: "Content, brand & marketing" },
    { value: "4", label: "Case studies", detail: "Brand & campaign stories" },
    { value: "2", label: "Podcast episodes", detail: "KareerTrek" },
    { value: "50+", label: "Cultural performances", detail: "Dance & arts" },
  ],
  languages: ["English — Proficient", "Hindi — Proficient"],
  certification: "Certified Master Channeler",
  interests: ["Spiritual Practices", "Reading", "Dance — Ballet & Jazz"],
  contact: {
    email: "aisha77654@gmail.com",
    linkedin: "",
    linkedinLabel: "LinkedIn — add your URL in content/site.ts",
    location: "Delhi / Noida, India",
    availability: "Open to brand, strategy, and client-facing roles",
    headline: "Have an idea? Lets talk!",
  },
  resumePath: "/resume.pdf",
  ogImage: "/images/assets/headshots/1000461326.jpg",
  heroHeadshots: [
    {
      src: "/images/assets/headshots/1000461328.jpg",
      alt: "Shairee Sinha — on stage with microphone",
    },
    {
      src: "/images/assets/headshots/1000463938.jpg",
      alt: "Shairee Sinha — editorial portrait",
    },
    {
      src: "/images/assets/headshots/1000463939.jpg",
      alt: "Shairee Sinha — candid portrait",
    },
    {
      src: "/images/assets/headshots/1000463941.jpg",
      alt: "Shairee Sinha — event portrait",
    },
    // {
    //   src: "/images/assets/headshots/1000461326.jpg",
    //   alt: "Shairee Sinha — editorial portrait",
    // },
    // {
    //   src: "/images/assets/headshots/1000463942.jpg",
    //   alt: "Shairee Sinha — cultural event",
    // },
    {
      src: "/images/assets/headshots/1000463982.jpg",
      alt: "Shairee Sinha speaking at a panel",
    },
    {
      src: "/images/assets/headshots/1000463983.jpg",
      alt: "Shairee Sinha with a group at an event",
    },
  ],
} as const;

export const sections = [
  { id: "opening", nav: "Home", label: "Home" },
  { id: "about", nav: "About", label: "About" },
  { id: "work", nav: "Work", label: "The work so far", intro: "Brand strategy, conscious storytelling, campaigns, and cultural leadership — four stories, each with a full case study." },
  { id: "journey", nav: "Journey", label: "Where I've worked" },
  { id: "beyond", nav: "Beyond", label: "Beyond the classroom", intro: "Culture, performance, and leadership that shape how I read people and brands." },
  { id: "thinking", nav: "Thinking", label: "The thinking", intro: "Perspectives on brand culture, psychology, and authenticity — more soon." },
  { id: "contact", nav: "Contact", label: "Let's talk" },
] as const;

/** @deprecated use sections */
export const chapters = sections;

export const sectionCopy = {
  work: {
    title: "The work so far",
  },
  journey: {
    workTitle: "Where I've worked",
    learningTitle: "Still learning, always leading",
  },
  leadershipChips: [
    "Consilium MUN — USG (2016–17)",
    "Best Dancer Award, Millennium School (2015)",
    "Cracovia Danza Festival, Poland",
    "Mountain Echoes Literary Festival, Bhutan",
  ],
} as const;