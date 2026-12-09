/**
 * The three projects featured on the home page. Short on purpose: the detail lives in each case study.
 * Order: a product I own and run, design-systems tooling, and open-source interaction craft.
 */

export type FeaturedWork = {
  slug: string;
  title: string;
  /** One line: what it is. */
  tagline: string;
  /** Release status, stated once. */
  status: string;
  image: string;
  imageAlt: string;
  /** Pixel size of the screenshot, so it renders whole at its own proportions, never cropped. */
  imageSize: { width: number; height: number };
  /** Matches the screenshot's own edge colour, so any spare height reads as part of the image. */
  imageBg: string;
  /** One short paragraph: what I delivered and why it matters. */
  summary: string;
  /** One or two concrete points. */
  proof: string[];
  link: { label: string; href: string };
};

export const featuredWork: FeaturedWork[] = [
  {
    slug: "lunary",
    title: "Lunary",
    tagline: "A subscription astrology and journaling app",
    status: "Live",
    image: "/images/web/lunary.webp",
    imageAlt: "Lunary on iPhone: the daily home screen, a birth chart and a personal horoscope",
    imageSize: { width: 1600, height: 1000 },
    imageBg: "#0b0a10",
    summary:
      "I designed the product and its interface, built it end to end, and run it: billing, support and content. It shows what it looks like when one person owns a product well past launch.",
    proof: [
      "Paying subscribers on Stripe subscriptions",
      "Planetary positions calculated on the device, so the astronomy works offline",
    ],
    link: { label: "lunary.app", href: "https://lunary.app" },
  },
  {
    slug: "saer",
    title: "Saer",
    tagline: "Design systems for people and coding agents",
    status: "Create and the Design demo are live; the developer tooling is in private beta",
    image: "/images/web/saer.webp",
    imageAlt: "Saer Design showing a checkout screen at three linked viewport widths, with layers on the left",
    imageSize: { width: 1600, height: 1000 },
    imageBg: "#1c1a26",
    summary:
      "I designed and built the whole thing: a scanner that reads the colour, type and spacing a codebase really uses, a read-only MCP server so coding agents build with that system, and a canvas to design against it. It keeps a team's design system and its code telling the same story.",
    proof: [
      "Runs locally with no model at scan time, so the same code always gives the same result",
      "Drift reporting and static accessibility checks, with a guard for pull requests",
    ],
    link: { label: "saer.app", href: "https://saer.app" },
  },
  {
    slug: "prism",
    title: "Prism",
    tagline: "An open-source React component library",
    status: "Live, MIT licensed",
    image: "/images/web/prism.webp",
    imageAlt: "Prism's home page with a working notification settings panel",
    imageSize: { width: 960, height: 600 },
    imageBg: "#080808",
    summary:
      "I designed and built every component, the motion, the documentation site and the publishing pipeline. It is interaction craft that is practical: components a team can drop in without adding a dependency.",
    proof: [
      "31 components with hand-written spring physics and zero runtime dependencies",
      "This site is built with it",
    ],
    link: { label: "prism.sammii.dev", href: "https://prism.sammii.dev" },
  },
];

export const getFeatured = (slug: string) => featuredWork.find((w) => w.slug === slug);
