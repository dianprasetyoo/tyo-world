export type StickyNoteColor = "yellow" | "pink" | "blue" | "green" | "orange" | "lilac";

export type StickyNote = {
  /** Front: the lesson, in your own words. Keep it short enough for a sticky note. */
  text: string;
  /** Back: where the lesson was learned. */
  learnedAt: string;
  color: StickyNoteColor;
};

/**
 * Scribbled in marker on the whiteboard behind the notes, two short lines; it can be erased.
 * An arrow under the second line points down to the marker on the tray.
 */
export const whiteboardGreeting = ["hi there!", "leave a doodle"] as const;

// TODO: these are drafts based on the CV — rewrite them in your own voice.
export const notes: StickyNote[] = [
  {
    text: "Build the foundation once. Ship features on it forever.",
    learnedAt: "Designing one shared frontend for three apps at RoaminRabbit.",
    color: "yellow",
  },
  {
    text: "One codebase, two platforms, zero excuses.",
    learnedAt: "React Native across the Sinbad and Sinbako apps.",
    color: "blue",
  },
  {
    text: "The ops team knows where the real bugs live. Ask them.",
    learnedAt: "Internal tools: the Admin Panel at Sinbad and the ERP at RoaminRabbit.",
    color: "pink",
  },
  {
    text: "Agree on the boilerplate before the first pull request.",
    learnedAt: "Contributing to the Nx monorepo setup at SawitPRO.",
    color: "green",
  },
  {
    text: "A QR code is only done when it scans at the gate.",
    learnedAt: "Event tickets for GetHolic at Red Eye Group.",
    color: "orange",
  },
  {
    text: "Real users change everything.",
    learnedAt: "My first project, with the Riau Provincial Health Office.",
    color: "lilac",
  },
  {
    text: "Keep learning. The stack will change anyway.",
    learnedAt: "The Arkademy bootcamp, and every year since.",
    color: "yellow",
  },
  {
    text: "Six years in. Still checking how to center a div.",
    learnedAt: "Every project, honestly.",
    color: "blue",
  },
];
