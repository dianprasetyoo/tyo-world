export type Platform = "Web" | "Mobile" | "Backend";

export type ProjectImage = {
  /** Path under /public, e.g. "/projects/sinbad/01.png". */
  src: string;
  alt: string;
  caption?: string;
  /** "contain" suits portrait mobile screenshots; defaults to "cover". */
  fit?: "cover" | "contain";
  /** Device drawn around a screenshot in the gallery. A set where every image is "phone" gets a taller stage. */
  frame?: "phone" | "browser";
  /** Pixel size of the file; a browser frame uses it to keep the screenshot's proportions. */
  width?: number;
  height?: number;
  /** Tiny base64 preview shown blurred while the full image loads. */
  blurDataURL?: string;
};

/** One app inside a project that ships several, such as a storefront, a partner portal, and an ERP. */
export type ProjectApp = {
  id: string;
  name: string;
  /** Short tab label for small screens. */
  shortName: string;
  /** Who uses the app. */
  audience: string;
  summary: string;
  stack: string[];
  highlights: string[];
  images: ProjectImage[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  sector: string;
  period?: string;
  role?: string;
  company?: string;
  platforms: Platform[];
  stack: string[];
  summary: string;
  description: string[];
  highlights: string[];
  /** The first image is used as the cover. Leave empty when the project has apps. */
  images: ProjectImage[];
  /** Separate apps, each with its own gallery and details, shown as tabs. */
  apps?: ProjectApp[];
  links?: { live?: string; repo?: string };
};

export type StopKind = "departure" | "work" | "transfer";

export type JourneyStop = {
  id: string;
  kind: StopKind;
  /** Year shown on the odometer while this stop is active. */
  year: string;
  period: string;
  /** Short, human-readable chapter title that tells the story of this stop. */
  chapter: string;
  role: string;
  org: string;
  /** Where the chapter happened, campus or office, shown under "Via" on the board (max 12 characters). */
  carrier: string;
  notes: string[];
  tags: string[];
  current?: boolean;
  projectSlug?: string;
};

/** A logo as a single 24×24 SVG path plus its brand color (hex without "#"). */
export type SkillIcon = { path: string; hex: string };

export type Skill = {
  name: string;
  icon: SkillIcon;
};

export type SkillGroup = {
  name: string;
  items: Skill[];
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
};

export type StampArt = "plane" | "sunrise" | "suitcase" | "balloon" | "cloud";
export type StampColor = "sky" | "sun" | "coral" | "cobalt" | "horizon";

/** A postage stamp sticker: a small illustrated keepsake from the journey. */
export type PostageStamp = {
  value: string;
  caption: string;
  art: StampArt;
  color: StampColor;
  /** Text on the round ink postmark that cancels the stamp, if any. */
  postmark?: string;
};

export type CarryOnArt =
  "laptop" | "hoodie" | "headphones" | "duck" | "tumbler" | "sketchbook" | "phone" | "chargers";

/** Something packed inside the cabin bag: what every trip of the journey brings along. */
export type CarryOnItem = {
  art: CarryOnArt;
  name: string;
  note: string;
};
