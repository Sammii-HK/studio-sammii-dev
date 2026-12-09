export type WebProduct = {
  slug: string;
  title: string;
  kind: string;
  /** What it is, in one or two words, so each item is classified accurately. */
  category?: "Developer tool" | "Creative work";
  oneLiner: string;
  image: string;
  imageAlt: string;
  /** The first link is the one the whole card opens. */
  links: { label: string; href: string }[];
  caseStudy?: string;
};

// Facts checked against the live pages on 7 December 2026. Screenshots in public/images/web are of those pages.
export const leadProduct: WebProduct & { note: string } = {
  slug: "saer",
  title: "Saer",
  kind: "Design systems for people and coding agents",
  oneLiner:
    "Read the design system in your code or create one, design with it on a canvas, give it to coding agents over MCP, and guard every pull request against drift.",
  note: "Create and the Design demo run in your browser, and the demo edits a bundled checkout. The scanner, component library, agent tools and Guard are in private beta for macOS on Apple Silicon.",
  image: "/images/web/saer.webp",
  imageAlt: "Saer Design showing a checkout screen at three linked viewport widths, with layers on the left",
  links: [
    { label: "saer.app", href: "https://saer.app" },
    { label: "Try the Design demo", href: "https://design.saer.app" },
    { label: "Open Create", href: "https://saer.app/create" },
  ],
};

export const webProducts: WebProduct[] = [
  {
    slug: "lunary",
    title: "Lunary",
    kind: "Astrology and journaling app",
    oneLiner: "Today's planetary transits mapped onto your own birth chart, alongside tarot, moods and a journal.",
    image: "/images/web/lunary.webp",
    imageAlt: "Lunary's birth chart page with a chart wheel",
    links: [{ label: "lunary.app", href: "https://lunary.app" }],
    caseStudy: "lunary",
  },
  {
    slug: "design",
    category: "Creative work",
    title: "design.sammii",
    kind: "Coded art, components and interactions",
    oneLiner: "Things to grab, peel, pull and play with, live in the browser, with MIT licensed code to copy.",
    image: "/images/web/design.webp",
    imageAlt: "design.sammii.dev showing a peelable sticker and a pull cord lamp",
    links: [{ label: "design.sammii.dev", href: "https://design.sammii.dev" }],
  },
  {
    slug: "prism",
    title: "Prism",
    kind: "React component library",
    oneLiner: "Components with spring physics, cursor-reactive colour and zero dependencies. Open source, MIT.",
    image: "/images/web/prism.webp",
    imageAlt: "Prism's home page with a working notification settings panel",
    links: [{ label: "prism.sammii.dev", href: "https://prism.sammii.dev" }],
    caseStudy: "prism",
  },
  {
    slug: "gamut",
    category: "Developer tool",
    title: "Gamut",
    kind: "OKLCH theme builder",
    oneLiner: "Shape a palette, check contrast, preview it on components and export CSS, Tailwind or JSON tokens.",
    image: "/images/web/gamut.webp",
    imageAlt: "Gamut showing an eleven step blue scale above a component preview",
    links: [{ label: "gamut.sammii.dev", href: "https://gamut.sammii.dev" }],
  },
  {
    slug: "type-lab",
    category: "Developer tool",
    title: "Type Lab",
    kind: "Typography tool",
    oneLiner: "Browse Google Fonts, pair heading, body and mono faces, set a fluid scale and export the tokens.",
    image: "/images/web/kern.webp",
    imageAlt: "Type Lab's font browser with filters and family cards",
    links: [{ label: "kern.sammii.dev", href: "https://kern.sammii.dev" }],
  },
  {
    slug: "orbit",
    category: "Creative work",
    title: "Orbit",
    kind: "Interactive walkthrough of an AI content pipeline",
    oneLiner: "How research, drafting and review connect in the pipeline behind my content, explored stage by stage.",
    image: "/images/web/orbit.webp",
    imageAlt: "Orbit's walkthrough page listing the stages of a content pipeline",
    links: [{ label: "orbit-live.sammii.dev", href: "https://orbit-live.sammii.dev" }],
  },
];
