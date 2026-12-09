/**
 * The three projects featured on the home page, in the order that serves a buyer: sustained ownership of a live
 * product first, then design-systems depth, then open-source interaction craft that anyone can inspect.
 *
 * Every claim here comes from the source repos, the live pages (checked 7 December 2026) or the verified profile.
 * No traffic, revenue, user or client figures are given because none have been verified for publication.
 */

export type Maturity = "Live" | "Live, partly private beta" | "Live, open source";

export type FeaturedWork = {
  slug: string;
  title: string;
  kind: string;
  /** What kind of work this is, so the reader is never left guessing. */
  classification: string;
  maturity: Maturity;
  availability: string;
  image: string;
  imageAlt: string;
  /** One or two sentences, used on the home page. */
  brief: string;
  role: string;
  /** Three or four items, used on the home page. The case study shows the full list from caseStudies. */
  built: string[];
  decision: { title: string; body: string };
  delivered: string[];
  links: { label: string; href: string }[];
};

export const featuredWork: FeaturedWork[] = [
  {
    slug: "lunary",
    title: "Lunary",
    kind: "A live subscription web app, designed, built and run solo",
    classification: "Product I operate",
    maturity: "Live",
    availability: "Open to anyone at lunary.app, with paying subscribers.",
    image: "/images/web/lunary.webp",
    imageAlt: "Lunary's birth chart page with a chart wheel",
    brief:
      "Astrology apps tend to be generic daily horoscopes. Lunary calculates real planetary positions for each person's own chart and builds a journaling habit around them, so it gets more personal the longer someone uses it.",
    role: "Founder. I designed the product and the interface, built all of it, and run it day to day, including billing and customer support.",
    built: [
      "The interface and the product: birth chart, transits, tarot, journal, streaks and pattern cards",
      "Sign-in, Stripe subscriptions with a free trial and the account lifecycle",
      "Native widgets and push notifications through Capacitor and Firebase",
      "Thousands of generated reference pages, and an MCP server for internal tooling",
    ],
    decision: {
      title: "Calculate the sky on the device",
      body: "Planetary positions are computed in the app with astronomy-engine instead of fetched from a server, so the astronomy layer works offline. Cache lifetimes adapt to how fast each planet moves.",
    },
    delivered: [
      "Live with paying subscribers, billed through Stripe",
      "Customer support handled directly, by me",
      "Changes come from watching real use: I reworked onboarding and navigation after a session recording showed someone struggling to find their birth chart",
      "The native iOS build has been through repeated App Review rounds under guideline 4.3(b)",
    ],
    links: [{ label: "lunary.app", href: "https://lunary.app" }],
  },
  {
    slug: "saer",
    title: "Saer",
    kind: "Design systems for people and for coding agents",
    classification: "Founder product, partly in private beta",
    maturity: "Live, partly private beta",
    availability:
      "Create and the Design demo run in your browser now. The scanner, component library, agent tools and Guard are in private beta for macOS on Apple Silicon.",
    image: "/images/web/saer.webp",
    imageAlt: "Saer Design showing a checkout screen at three linked viewport widths, with layers on the left",
    brief:
      "Coding agents build interfaces without knowing the design system a team already has, so every pull request drifts a little further from it. Saer reads the real system out of your code, hands it to agents, and guards pull requests against drift.",
    role: "Founder. I designed the product and its interface and engineered all of it, from the scanner to the canvas.",
    built: [
      "A scanner that reconstructs the colour, type and spacing scales and the components a codebase actually uses, and reports exact and near-match drift",
      "A read-only MCP server so coding agents build with the real system",
      "A browser canvas for designing against that system, with linked viewport widths",
      "Static accessibility checks and a pull request guard",
    ],
    decision: {
      title: "Deterministic, local, no model at scan time",
      body: "The scan runs on your machine with no account and no model call, so the same code always gives the same system and your source never leaves your laptop. Agents get that evidence read-only, so they can use the system but not rewrite it.",
    },
    delivered: [
      "Create and the Design demo are live and can be opened now; the demo edits a bundled checkout, not your code",
      "The scanner, component library, agent tools and Guard are in private beta, not publicly available",
      "No customer or usage figures are claimed",
    ],
    links: [
      { label: "saer.app", href: "https://saer.app" },
      { label: "Try the Design demo", href: "https://design.saer.app" },
    ],
  },
  {
    slug: "prism",
    title: "Prism",
    kind: "An open-source React component library with hand-written motion",
    classification: "Founder product, open source",
    maturity: "Live, open source",
    availability: "Free under the MIT licence. Documentation, live demos and source are public.",
    image: "/images/web/prism.webp",
    imageAlt: "Prism's home page with a working notification settings panel",
    brief:
      "Most motion-heavy component libraries bring an animation framework and a styling runtime with them. I wanted interaction that feels physical, in components a team can drop in without adding dependencies.",
    role: "Design and engineering, all of it: the components, the motion, the documentation site and the release pipeline.",
    built: [
      "31 components and an Interaction Lab, all reacting to the cursor",
      "Spring physics written by hand on requestAnimationFrame",
      "A live documentation site where every component can be tried in place",
      "An automated daily build-and-publish pipeline for new components",
    ],
    decision: {
      title: "Write the physics, keep the dependencies at zero",
      body: "Rather than adopting a motion library, the springs are a few lines of maths that run on requestAnimationFrame. That keeps the runtime dependency count at zero, keeps the motion tunable, and means a team can adopt a component without inheriting a framework.",
    },
    delivered: [
      "Published and open source under MIT, so the code and the claims can be checked",
      "This site is built with it: the spotlight cards, animated border and cursor glow here are Prism components",
      "No adoption figures are claimed",
    ],
    links: [
      { label: "prism.sammii.dev", href: "https://prism.sammii.dev" },
      { label: "Source on GitHub", href: "https://github.com/Sammii-HK/prism" },
    ],
  },
];

export const getFeatured = (slug: string) => featuredWork.find((w) => w.slug === slug);

/** Employer and team work, kept apart from client work and from products I operate. */
export const professionalWork = [
  {
    org: "Garden Computing",
    role: "Founding design engineer",
    points: [
      "Built the component library and design system from scratch: shared primitives, design tokens and a Radix-based headless component layer",
      "Designed the marketing homepage and rebuilt it with that system",
      "Named and designed Waffle, Garden's largest demo, and implemented substantial parts of it under a tight deadline so it was ready to present",
    ],
    note: "Waffle was a demo product built to be presented, not a customer's production deployment. There is no public link to show.",
  },
];

/** The broader catalogue lives on the Work page. Experiments and smaller tools, none of them client work. */
export const experimentSlugs = ["design", "gamut", "type-lab", "orbit"];
