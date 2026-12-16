export type Platform = "Web" | "Mobile" | "Backend";

export type ProjectImage = {
  /** Path under /public, e.g. "/projects/sinbad/01.png". */
  src: string;
  alt: string;
  caption?: string;
  /** "contain" suits portrait mobile screenshots; defaults to "cover". */
  fit?: "cover" | "contain";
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
  /** The first image is used as the cover. */
  images: ProjectImage[];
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
  /** Short organization name for the departure board (max 12 characters). */
  carrier: string;
  notes: string[];
  tags: string[];
  current?: boolean;
  projectSlug?: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
};
