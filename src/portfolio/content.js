// Everything the site says lives here. Edit freely.

export const hero = {
  // Drop your generated image here; until then the illustrated desk scene is used.
  image: "/assets/hero-dreamy.webp",
  fallback: "/assets/hero-suhani.webp",
  hello: "Hey, I'm Suhani",
  chip: "Final-year UX Design @ MIT ADT University",
  basedIn: "PUNE, MH",
};

export const whatIDo =
  "I turn deep user research into clear, trustworthy products, from first insight to final pixel. Interfaces that feel obvious, flows that earn trust, and details that quietly do the work.";

export const stats = [
  { value: 150, suffix: "+", label: "High-fidelity screens", note: "designed for UGAO's admin and field apps at Wysbrx" },
  { value: 2, suffix: "", label: "Design internships", note: "product design at Wysbrx, research at ABDA Studio" },
  { value: 3, suffix: "", label: "Case studies", note: "AI commerce, payment safety and assistive health" },
];

export const work = [
  {
    title: "An AI copilot that runs the shop while you sleep",
    name: "CoSell",
    kicker: "Agentic AI",
    story: [
      "A solo seller on Amazon, Flipkart and Meesho spends her day refreshing dashboards. CoSell watches them for her: pricing, stock, returns and ads.",
      "The hard part wasn't automation, it was trust. Approval flows, adjustable automation levels and plain-language explanations keep her in control of every decision that matters.",
    ],
    pull: "Hand her only the decisions that need her.",
    label: "Agentic AI · E-commerce",
    question: "How might a solo seller run three marketplaces without living inside them?",
    year: "2026",
    tags: ["AI", "E-commerce", "Web and mobile"],
    body: "Watches Amazon, Flipkart and Meesho for a solo seller, and hands her only the decisions that need her.",
    image: "/work/cosell/home.webp",
    cover: "cosell",
    href: "/work/cosell/",
    demo: "/work/cosell/demo/index.html#/login",
    tools: "Figma, AI tools",
    film: { src: "/work/cosell/card.mp4", poster: "/work/cosell/card-poster.webp", ratio: "5 / 2", alt: "Short film of the CoSell prototype: Co flags a price drop overnight, the seller approves the fix, and the web and mobile apps appear side by side." },
  },
  {
    title: "The right pause before money leaves",
    name: "Paywise",
    kicker: "Payment safety",
    story: [
      "UPI made paying instant, and scammers noticed. Paywise adds a pause at the one moment it matters: right before money leaves.",
      "When something does go wrong, it switches from shield to guide, walking people calmly through the first hour after a scam.",
    ],
    pull: "The right pause, at the right second.",
    label: "Fintech · Safety",
    question: "What if the right pause could stop a scam before money leaves?",
    year: "2026",
    tags: ["Fintech", "Safety", "UPI"],
    body: "A scam shield for UPI payments, and a calm guide for the first hour after a scam.",
    image: "/work/paywise/cover.webp",
    cover: "paywise",
    href: "/work/paywise/",
    demo: "/work/paywise/demo/",
    tools: "Figma",
    film: { src: "/work/paywise/card.mp4", poster: "/work/paywise/card-poster.webp", ratio: "5 / 2", alt: "Short film of the Paywise prototype: a risky UPI payment gets a 10-second pause, and the trusted contact's phone shows the alert." },
  },
  {
    title: "Turning therapy into a rhythm you can keep",
    name: "SteadyTrack",
    kicker: "Assistive health",
    story: [
      "Hand exercises help people with Parkinson's, but doing them alone at home is hard to keep up.",
      "SteadyTrack pairs a smart therapy glove with a companion app that turns each session into guided, rhythmic practice, with progress you can actually feel.",
    ],
    pull: "Therapy as a rhythm, not a chore.",
    label: "Health · Wearable + App",
    question: "How can daily therapy for Parkinson's feel like a rhythm, not a chore?",
    year: "2026",
    tags: ["Health", "Wearable + App", "Accessibility"],
    body: "A smart therapy glove and companion app for guided, rhythmic hand exercises for Parkinson's at home.",
    image: "/work/steadytrack/hero-glove-app.webp",
    cover: "steadytrack",
    href: "/work/steadytrack/",
    tools: "Figma, FigJam",
    film: { src: "/work/steadytrack/card.mp4", poster: "/work/steadytrack/card-poster.webp", ratio: "5 / 2", alt: "Short film of SteadyTrack: the app starts a session, the beat pulses on screen and on the glove, and the session ends with a summary for the physio." },
  },
  {
    title: "Walk the visit before the space is built",
    name: "Plenum",
    kicker: "Collaborative B2B SaaS",
    story: [
      "Stores, offices and clinics are designed by specialists who each work in their own tool. Problems between their work show up on site, in the last week.",
      "Plenum puts everyone on one model of the space. A visitor walks through it, and each clash between layers appears at the second it happens, with one owner and a reason.",
    ],
    pull: "Find the clash before the opening week.",
    label: "B2B SaaS · Spatial design",
    question: "How might a team find where their work clashes before a space is built?",
    year: "2026",
    tags: ["B2B SaaS", "Collaboration", "AI predictions"],
    body: "A shared workspace where a team plans a physical space, walks a visitor through it, and checks the real visit after opening.",
    image: "/work/spatial/screen-visit.webp",
    href: "/work/spatial/",
    demo: "/work/spatial/live/",
    tools: "Figma, Blender, React",
    film: { src: "/work/spatial/card.mp4", poster: "/work/spatial/card-poster.webp", ratio: "5 / 2", alt: "Short film of the Plenum prototype: a visitor walks the store model, the film clash appears at 3:40 with its owner and reason, then the real visit after opening." },
  },
];

export const about = [
  "I came to product design through people first: watching how someone hesitates over a button, or trusts a screen a little too much. That curiosity turned into research, and research turned into design.",
  "I'm a final-year UX Design student at MIT ADT University with a minor in Graphic Design, so I care as much about how a screen looks as how it works. I take products from research and user flows to high-fidelity interfaces and design systems.",
  "I'm drawn to accessible, intuitive experiences, and to the new questions AI-driven interactions raise about trust and control.",
];

export const experience = [
  {
    from: "Jun '26",
    to: "Jul '26",
    role: "UI/UX Designer Intern",
    org: "Wysbrx Technologies · UGAO for Industree Foundation",
    place: "Remote",
    points: [
      "Redesigned admin and field app screens and designed new flows, delivering 150+ high-fidelity screens.",
      "Designed for accessibility: bilingual support, clear hierarchy and simple guided forms.",
      "Built a shared design system and worked closely with developers.",
    ],
  },
  {
    from: "May '25",
    to: "Jul '25",
    role: "Research Intern",
    org: "ABDA Studio · Boutique hotel website",
    place: "Hyderabad",
    points: [
      "Led brand discovery and a competitor analysis of leading hotel sites.",
      "Ran user interviews and turned the insights into a clear design direction.",
      "Designed wireframes and early visual explorations.",
    ],
  },
];

// Add real quotes only: { name, role, quote }. The section hides while empty.
export const recommendations = [];

export const contact = {
  email: "suhanirajoria19@gmail.com",
  links: [
    ["LinkedIn", ""],
    ["Behance", "https://www.behance.net/suhanirajoria19"],
  ],
  // Add your profile URLs to show these icons in the footer.
  instagram: "",
  spotify: "",
};

export const skills = [
  "ux research", "user interviews", "journey mapping", "information architecture",
  "user flows", "wireframing", "prototyping", "interaction design",
  "design systems", "accessibility", "visual design", "branding", "typography",
  "figma", "dev handoff", "react",
];

// Drop the photo you send me here.
export const aboutPhoto = "/assets/about-suhani.webp";
