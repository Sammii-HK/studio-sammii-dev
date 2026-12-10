/**
 * The single source of truth for project imagery. Icons live in public/images/apps, screenshots in
 * public/images/web. Every page (home, Work, case studies, cards) reads from here, so replacing a file or
 * fixing a description happens once. Nothing else should hard-code a path under /images/apps or /images/web.
 *
 * Screenshots are real captures of the live products. `imageDark` exists only where the product genuinely
 * ships a dark theme and the pair was captured from the same screen, state and viewport. Products without it
 * show their single capture in both Studio themes.
 */

export type ProjectShot = {
  /** The screenshot. When `imageDark` is set this is the light-theme capture. */
  image: string;
  /** The matching dark-theme capture, only where the product supports both themes. */
  imageDark?: string;
  imageAlt: string;
  /** Pixel size of the screenshot (identical for both themes), so layout never shifts. */
  imageSize: { width: number; height: number };
  /** Frame colour behind the screenshot: matches its edge so spare height reads as part of the image. */
  imageBg: string;
  /** Frame colour for the dark capture. Falls back to `imageBg`. */
  imageBgDark?: string;
};

export type ProjectMedia = Partial<ProjectShot> & {
  /** Square app or product icon. */
  icon?: string;
  /** Further screens shown on the case study. */
  gallery?: (ProjectShot & { label: string })[];
};

const apps = (name: string) => `/images/apps/${name}.png`;
const web = (name: string) => `/images/web/${name}.webp`;

export const projectMedia = {
  saer: {
    icon: apps("saer"),
    image: web("saer-light"),
    imageDark: web("saer-dark"),
    imageAlt: "Saer Design's interactive checkout demo: layers on the left, a canvas with three linked viewport widths, and style controls",
    imageSize: { width: 1600, height: 1000 },
    imageBg: "#ffffff",
    imageBgDark: "#1c1a28",
  },
  lunary: {
    icon: apps("lunary"),
    // The app screens are captured in the dark theme only; the authenticated app could not be captured in light.
    image: web("lunary"),
    imageAlt: "Lunary on iPhone: the daily home screen, a birth chart and a personal horoscope",
    imageSize: { width: 1600, height: 1000 },
    imageBg: "#0b0a10",
    gallery: [
      {
        label: "Cosmic calendar on the web",
        image: web("lunary-calendar-light"),
        imageDark: web("lunary-calendar-dark"),
        imageAlt: "Lunary's cosmic calendar listing upcoming eclipses, retrogrades and moon events, with filters for each kind",
        imageSize: { width: 1600, height: 1000 },
        imageBg: "#fafafe",
        imageBgDark: "#0a0a0a",
      },
    ],
  },
  prism: {
    icon: apps("prism"),
    // Prism ships a single dark theme.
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
    // design.sammii.dev is dark only.
    image: web("design"),
    imageAlt: "design.sammii.dev showing a peelable sticker and a pull cord lamp",
    imageSize: { width: 960, height: 600 },
    imageBg: "#050506",
  },
  gamut: {
    image: web("gamut-light"),
    imageDark: web("gamut-dark"),
    imageAlt: "Gamut showing an eleven step blue scale above a component preview",
    imageSize: { width: 1280, height: 800 },
    imageBg: "#f9f9f9",
    imageBgDark: "#0a0a0a",
  },
  "type-lab": {
    image: web("type-lab-light"),
    imageDark: web("type-lab-dark"),
    imageAlt: "Type Lab's font browser with filters and family cards",
    imageSize: { width: 1280, height: 800 },
    imageBg: "#fafaf9",
    imageBgDark: "#0c0a08",
  },
  orbit: {
    // Orbit is dark only.
    image: web("orbit"),
    imageAlt: "Orbit's walkthrough page listing the stages of a content pipeline",
    imageSize: { width: 960, height: 600 },
    imageBg: "#10110f",
  },
} satisfies Record<string, ProjectMedia>;

export type ProjectSlug = keyof typeof projectMedia;

/** Spread into a project entry: `...mediaFor("lunary")`. */
export const mediaFor = <S extends ProjectSlug>(slug: S) => projectMedia[slug];
