import { journey } from "@/data/journey";
import { notes } from "@/data/notes";
import { pad } from "@/lib/utils";
import type { PostageStamp } from "@/types";

const first = journey[0];

/** Postage stamp stickers placed around the site, keyed by where they are stuck. */
export const stamps = {
  hero: {
    value: first ? String(first.year) : "",
    caption: "Hello, world",
    art: "sunrise",
    color: "horizon",
    postmark: "Departed · Software Engineer · ",
  },
  journey: {
    value: pad(journey.length),
    caption: "Chapters",
    art: "balloon",
    color: "sun",
  },
  toolkit: [
    { value: "6+", caption: "Years packed", art: "suitcase", color: "coral" },
    { value: "API", caption: "Front to back", art: "plane", color: "sky" },
  ],
  notes: {
    value: pad(notes.length),
    caption: "Window seat",
    art: "cloud",
    color: "cobalt",
  },
  contact: {
    value: "Now",
    caption: "Next stop",
    art: "plane",
    color: "sun",
    postmark: "Say hello · Reply soon · ",
  },
} satisfies Record<string, PostageStamp | PostageStamp[]>;
