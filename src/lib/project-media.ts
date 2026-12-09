/**
 * The single source of truth for project imagery. Icons live in public/images/apps, screenshots in
 * public/images/web. Every page (home, Work, case studies, cards) reads from here, so replacing a file or
 * fixing a description happens once. Nothing else should hard-code a path under /images/apps or /images/web.
 */

export type ProjectMedia = {
  /** Square app or product icon. */
  icon?: string;
  /** Screenshot, shown whole at its own proportions. */
  image?: string;
  imageAlt?: string;
  /** Pixel size of the screenshot, so it can be laid out without cropping. */
  imageSize?: { width: number; height: number };
  /** Matches the screenshot's edge colour, so spare height reads as part of the image. */
  imageBg?: string;
};

const apps = (name: string) => `/images/apps/${name}.png`;
const web = (name: string) => `/images/web/${name}.webp`;

export const projectMedia = {
  saer: {
    icon: apps("saer"),
    image: web("saer"),
    imageAlt: "Saer Design showing a checkout screen at three linked viewport widths, with layers on the left",
    imageSize: { width: 1600, height: 1000 },
    imageBg: "#1c1a26",
  },
  lunary: {
    icon: apps("lunary"),
    image: web("lunary"),
    imageAlt: "Lunary on iPhone: the daily home screen, a birth chart and a personal horoscope",
    imageSize: { width: 1600, height: 1000 },
    imageBg: "#0b0a10",
  },
  prism: {
    icon: apps("prism"),
    image: web("prism"),
    imageAlt: "Prism's home page with a working notification settings panel",
    imageSize: { width: 960, height: 600 },
    imageBg: "#080808",
  },
  iprep: { icon: apps("iprep") },
  strata: { icon: apps("strata") },
  postready: { icon: apps("postready") },
  "crystal-index": { icon: apps("crystal-index") },
  ceres: { icon: apps("ceres") },
  design: {
    image: web("design"),
    imageAlt: "design.sammii.dev showing a peelable sticker and a pull cord lamp",
  },
  gamut: {
    image: web("gamut"),
    imageAlt: "Gamut showing an eleven step blue scale above a component preview",
  },
  "type-lab": {
    image: web("kern"),
    imageAlt: "Type Lab's font browser with filters and family cards",
  },
  orbit: {
    image: web("orbit"),
    imageAlt: "Orbit's walkthrough page listing the stages of a content pipeline",
  },
} satisfies Record<string, ProjectMedia>;

export type ProjectSlug = keyof typeof projectMedia;

/** Spread into a project entry: `...mediaFor("lunary")`. */
export const mediaFor = <S extends ProjectSlug>(slug: S) => projectMedia[slug];
