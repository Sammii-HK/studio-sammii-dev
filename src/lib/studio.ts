/**
 * The studio's offer: three ways to work together, and the disciplines behind them. Every example link points at
 * work that exists and is live. No client names, prices for bespoke work or outcomes are invented here.
 */

export type Route = {
  id: "packages" | "bespoke" | "agencies";
  title: string;
  summary: string;
  cta: { text: string; href: string };
};

export const routes: Route[] = [
  {
    id: "packages",
    title: "Website packages",
    summary: "Fixed scope and a clear price range, for businesses that want a better site without a long project. From £350.",
    cta: { text: "See the packages", href: "/websites" },
  },
  {
    id: "bespoke",
    title: "Bespoke commissions",
    summary: "Custom proposals for more ambitious work: interactive experiences, motion, data visualisation, generative work and AI.",
    cta: { text: "Commission something", href: "/contact?topic=bespoke" },
  },
  {
    id: "agencies",
    title: "Agency partnerships",
    summary: "A design engineering and creative technology partner for agencies and studios, by project or on retainer.",
    cta: { text: "Partner with the studio", href: "/agencies" },
  },
];

export type Evidence = { label: string; note: string; href: string };

export type Discipline = {
  slug: string;
  title: string;
  /** Short line for cards and the services index. */
  summary: string;
  /** Opens the page; also the meta description base. */
  intro: string;
  forWho: string[];
  commission: string[];
  deliverables: string[];
  value: string[];
  approach: string[];
  evidence: Evidence[];
  seoTitle: string;
  seoDescription: string;
};

export const websiteDiscipline = {
  slug: "websites",
  title: "Website design and development",
  summary: "Small business sites, brand websites, ecommerce, portfolios and redesigns, from fixed packages to bespoke builds.",
  href: "/websites",
};

export const disciplines: Discipline[] = [
  {
    slug: "creative-technology",
    title: "Creative technology and media engineering",
    summary: "Interactive experiences, real-time graphics and experimental interfaces that run in the browser.",
    intro:
      "Experiences people play with rather than scroll past: interactive campaigns, immersive websites, real-time graphics and experimental interfaces, designed and built by one person so the idea survives the build.",
    forWho: [
      "Brands and campaign teams who want something people interact with",
      "Galleries, museums and cultural organisations",
      "Agencies with the concept who need it built properly",
    ],
    commission: [
      "Interactive digital experiences and immersive websites",
      "WebGL and real-time graphics",
      "Creative coding for campaigns and exhibitions",
      "Experimental interfaces and interactive audiovisual pieces",
      "Screen-based digital installations",
    ],
    deliverables: [
      "The finished experience, deployed and tested on real devices",
      "A reduced-motion version and keyboard access",
      "Source code and a handover note, with rights agreed in the proposal",
    ],
    value: [
      "A piece people remember and share, not a template",
      "One person owns concept and code, so nothing is lost between design and build",
      "Built to be usable and fast, not only impressive",
    ],
    approach: [
      "Prototype the interaction in code first, so you can feel it before committing",
      "Keep the idea and cut whatever does not serve it",
      "Test on phones, with a keyboard and with reduced motion switched on",
    ],
    evidence: [
      { label: "design.sammii.dev", note: "Coded art, components and interactions, live in the browser", href: "https://design.sammii.dev" },
      { label: "Prism", note: "Spring physics and cursor-reactive colour, open source", href: "https://prism.sammii.dev" },
    ],
    seoTitle: "Creative technology and interactive experiences | Studio Sammii",
    seoDescription:
      "Commission interactive experiences, immersive websites, real-time graphics and experimental interfaces from an independent creative technology studio in London.",
  },
  {
    slug: "design-engineering",
    title: "Design engineering and digital products",
    summary: "Product UI, functional prototypes, design systems and component libraries, designed and built in code.",
    intro:
      "The seam between design and code: interfaces designed and implemented together, design systems that work in the codebase as well as in Figma, and prototypes that behave like the real thing.",
    forWho: [
      "Startups building a product interface",
      "Teams with a design system that has drifted or does not exist yet",
      "Agencies that need ambitious designs implemented faithfully",
    ],
    commission: [
      "Digital product design and development",
      "High-fidelity functional prototypes",
      "Design systems and component libraries",
      "Design-to-code implementation",
      "Accessible, polished interfaces",
      "Technical creative direction",
    ],
    deliverables: [
      "Components and tokens in your codebase, documented",
      "Working prototypes you can put in front of users",
      "Usage guidance so the system survives the next team change",
    ],
    value: [
      "Fewer hand-offs, so fewer things lost between design and build",
      "Consistent interfaces that are quicker to extend",
      "Accessibility handled in the components, not bolted on afterwards",
    ],
    approach: [
      "Start from what already exists in your product and your brand",
      "Build the smallest real version first, then widen it",
      "Check the finished screens against the system, not by eye alone",
    ],
    evidence: [
      { label: "Saer", note: "One design system for people and coding agents", href: "https://saer.app" },
      { label: "Prism", note: "A zero-dependency React component library", href: "https://prism.sammii.dev" },
      { label: "Gamut", note: "An OKLCH theme builder with contrast checks and token export", href: "https://gamut.sammii.dev" },
    ],
    seoTitle: "Design engineering, design systems and prototypes | Studio Sammii",
    seoDescription:
      "Design engineering for digital products: product UI, functional prototypes, design systems and component libraries, built in code by an independent studio in London.",
  },
  {
    slug: "interaction-and-motion-design",
    title: "Interaction and motion design",
    summary: "Motion graphics, kinetic typography, product animation and microinteractions that explain and delight.",
    intro:
      "Motion that carries meaning: animated brand moments, product animations, kinetic typography and interface details that make something feel considered, built so they stay fast and respect reduced-motion settings.",
    forWho: [
      "Brands launching a product or campaign",
      "Product teams whose interface feels flat",
      "Agencies needing motion implemented in code",
    ],
    commission: [
      "Motion graphics and kinetic typography",
      "Animated brand experiences",
      "Product animations",
      "Microinteractions",
      "Interactive storytelling",
      "Digital campaigns",
    ],
    deliverables: [
      "Finished animation as video, code or both, depending on where it will live",
      "Motion specifications your own team can reuse",
      "Reduced-motion alternatives for anything that moves on the web",
    ],
    value: [
      "Complex ideas explained faster than text can",
      "Interfaces that feel responsive and finished",
      "Motion that stays smooth on ordinary phones",
    ],
    approach: [
      "Decide what the movement is for before deciding how it looks",
      "Choreograph timing and easing as a system, not shot by shot",
      "Measure it on real devices, and give people a way to turn it down",
    ],
    evidence: [
      { label: "design.sammii.dev", note: "Things to grab, peel, pull and play with", href: "https://design.sammii.dev" },
      { label: "Prism", note: "Components with spring physics", href: "https://prism.sammii.dev" },
    ],
    seoTitle: "Motion graphics and interaction design | Studio Sammii",
    seoDescription:
      "Motion graphics, kinetic typography, product animation and microinteractions, designed and built for brands, products and campaigns by an independent London studio.",
  },
  {
    slug: "information-design-and-data-visualisation",
    title: "Information design and data visualisation",
    summary: "Infographics, interactive reports and data visualisation that make complex information clear.",
    intro:
      "Complicated information turned into something a person can read in a minute: editorial infographics, interactive reports and data visualisations, rooted in graphic design and visual communication.",
    forWho: [
      "Organisations publishing reports, research or findings",
      "Educational and scientific bodies with dense material",
      "Brands and publishers who want data to be shareable",
    ],
    commission: [
      "Infographics and editorial information design",
      "Interactive reports",
      "Data visualisation, static and interactive",
      "Complex information experiences",
      "Scientific and educational visualisation",
    ],
    deliverables: [
      "Finished graphics in the formats you will publish in",
      "Interactive versions that work on a phone",
      "Accessible text alternatives and a documented data source",
    ],
    value: [
      "Readers understand the point without reading the appendix",
      "Material that travels on social and in presentations",
      "Honest charts that show what the data supports",
    ],
    approach: [
      "Start from the question the reader needs answered",
      "Choose the form from the data, not from habit",
      "Label, annotate and test until someone new can read it unaided",
    ],
    evidence: [
      { label: "Charts and communication experiments", note: "Data and information design studies on sammii.dev", href: "https://sammii.dev/labs/charts" },
      { label: "labs.sammii.dev", note: "Experimental research and creative exploration", href: "https://labs.sammii.dev" },
    ],
    seoTitle: "Information design, infographics and data visualisation | Studio Sammii",
    seoDescription:
      "Infographics, interactive reports and data visualisation from a designer and engineer with a visual communication background. Independent studio in London.",
  },
  {
    slug: "generative-design-and-creative-coding",
    title: "Generative design and creative coding",
    summary: "Generative art, procedural graphics and algorithmic visual identities made with code.",
    intro:
      "Visual systems that make their own variations: generative artwork, procedural graphics, data-driven pieces and identities that respond rather than repeat.",
    forWho: [
      "Brands wanting an identity that can generate endless variations",
      "Artists, galleries and festivals",
      "Teams producing data-driven editorial or campaign visuals",
    ],
    commission: [
      "Generative art",
      "Procedural graphics",
      "Algorithmic visual identities",
      "Data-driven artwork",
      "Experimental visual systems",
    ],
    deliverables: [
      "The generator, running and documented",
      "A set of selected outputs in print or screen resolutions",
      "Controls and rules so your team can produce more",
    ],
    value: [
      "A visual language that scales without being redrawn each time",
      "Work that is distinctive because it is made from rules, not stock",
      "Variation with a consistent character",
    ],
    approach: [
      "Define the rules and the palette first, then explore with them",
      "Curate hard: the generator makes many, the client sees the best",
      "Keep the parameters legible so the system can be handed on",
    ],
    evidence: [
      { label: "design.sammii.dev", note: "Coded art and computational experiments", href: "https://design.sammii.dev" },
      { label: "Gamut", note: "A colour engine built from first principles in OKLCH", href: "https://gamut.sammii.dev" },
    ],
    seoTitle: "Generative design and creative coding | Studio Sammii",
    seoDescription:
      "Generative art, procedural graphics and algorithmic visual identities, made with code by an independent creative technology studio in London.",
  },
  {
    slug: "ai-and-emerging-technologies",
    title: "AI and emerging technologies",
    summary: "AI-powered creative experiences, generative interfaces and thoughtful human and AI interaction.",
    intro:
      "Practical, well-designed uses of AI: creative experiences, generative interfaces and tools that give people control, built by someone who runs products on agents every day.",
    forWho: [
      "Businesses exploring what AI could do for their product",
      "Cultural and educational organisations experimenting with new media",
      "Startups building AI features that need real interface design",
    ],
    commission: [
      "AI-powered creative experiences",
      "Generative interfaces",
      "Intelligent digital products",
      "Experimental human and AI interactions",
      "Creative applications of emerging technologies",
    ],
    deliverables: [
      "A working prototype or product, deployed",
      "Notes on what the model does, where it fails and how it is checked",
      "Guardrails and review steps built into the workflow",
    ],
    value: [
      "AI features people can understand and trust",
      "Prototypes in days, so you learn before you commit",
      "Interface design as part of the AI work, not an afterthought",
    ],
    approach: [
      "Prove the idea with a small prototype before building around it",
      "Keep a person in control of anything that matters",
      "Check outputs against the source, and record how",
    ],
    evidence: [
      { label: "Saer", note: "Gives coding agents the design system over MCP and guards pull requests", href: "https://saer.app" },
      { label: "Orbit", note: "An AI content pipeline, explored stage by stage", href: "https://orbit-live.sammii.dev" },
    ],
    seoTitle: "AI-powered creative experiences and interfaces | Studio Sammii",
    seoDescription:
      "AI-powered creative experiences, generative interfaces and intelligent products, designed and built by an independent studio in London.",
  },
];

export const getDiscipline = (slug: string) => disciplines.find((d) => d.slug === slug);

export const agencyOfferings = [
  { title: "White-label website development", text: "Sites built to your designs and under your name, where you want that." },
  { title: "Technical implementation of ambitious designs", text: "The animations, interactions and details that usually get cut in build." },
  { title: "Interactive campaign development", text: "Campaign pieces built in code, tested on real devices." },
  { title: "Motion and interaction implementation", text: "Motion specifications turned into fast, accessible front-end code." },
  { title: "Rapid prototyping", text: "A working prototype quickly, so a pitch or a decision rests on something real." },
  { title: "Design system implementation", text: "Tokens and components set up in your client's codebase, with documentation." },
  { title: "Specialist consultancy", text: "A second pair of eyes on technical creative direction, accessibility and feasibility." },
  { title: "Project work and retainers", text: "One project, or a standing arrangement agreed in writing, whichever fits." },
];

/** Enquiry journeys. `value` is what `/contact?topic=` receives; the first four existed before and keep their values. */
export const enquiryTopics = [
  { value: "packages", label: "Website package" },
  { value: "bespoke", label: "Bespoke creative commission" },
  { value: "agency", label: "Agency partnership" },
  { value: "retainer", label: "Consultancy or retainer" },
  { value: "project", label: "Fixed-scope project" },
  { value: "contract", label: "Contract or permanent role" },
  { value: "app-review", label: "App Review Rescue" },
  { value: "other", label: "Something else" },
] as const;

export type TopicValue = (typeof enquiryTopics)[number]["value"];

export const topicGuidance: Record<TopicValue, { heading: string; placeholder: string; include: string; budgets: string[] }> = {
  packages: {
    heading: "Website package",
    placeholder: "Your business, your current site if you have one, and the package you think fits.",
    include: "Your website address, which package you are looking at, and anything you cannot get customers to do on it today.",
    budgets: ["Under £600", "£600 to £1,200", "£1,200 to £1,800", "Not sure yet"],
  },
  bespoke: {
    heading: "Bespoke creative commission",
    placeholder: "What you want to make, who it is for, where it will live and when you need it.",
    include: "The idea or brief, the audience, where it will be seen, any deadline, and links to references you like.",
    budgets: ["Under £3,000", "£3,000 to £10,000", "£10,000 to £25,000", "£25,000 or more", "Not sure yet"],
  },
  agency: {
    heading: "Agency partnership",
    placeholder: "Your agency, the kind of projects you take on, and where you need a technical creative partner.",
    include: "The agency, the kind of work you need implemented, whether it is white-label, and how often you expect to need help.",
    budgets: ["One project", "Regular projects", "Retainer", "Not sure yet"],
  },
  retainer: {
    heading: "Consultancy or retainer",
    placeholder: "The team, what you want advice or ongoing help with, and how many days a month you imagine.",
    include: "The team, the area you want help with, and a rough idea of how many days a month.",
    budgets: ["Ad hoc advice", "A few days a month", "Weekly", "Not sure yet"],
  },
  project: {
    heading: "Fixed-scope project",
    placeholder: "Tell me about your project, timeline and what done looks like.",
    include: "The goal, the timeline and what done looks like.",
    budgets: ["Under £1,000", "£1,000 to £3,000", "£3,000 or more"],
  },
  contract: {
    heading: "Contract or permanent role",
    placeholder: "Role, team, start date, length, day rate or salary band, and IR35 status if known.",
    include: "Start date, length, day rate or band, IR35 status and whether the role is remote.",
    budgets: ["Under £1,000", "£1,000 to £3,000", "£3,000 or more"],
  },
  "app-review": {
    heading: "App Review Rescue",
    placeholder: "App name, the guideline Apple cited, and the rejection message if you can paste it.",
    include: "The guideline number and the full rejection message from App Store Connect.",
    budgets: ["Under £1,000", "£1,000 to £3,000", "£3,000 or more"],
  },
  other: {
    heading: "Something else",
    placeholder: "Tell me what you need.",
    include: "What you are trying to do and by when.",
    budgets: ["Under £1,000", "£1,000 to £3,000", "£3,000 or more"],
  },
};

export const timelineOptions = ["As soon as possible", "Within a month", "In one to three months", "Flexible"];
