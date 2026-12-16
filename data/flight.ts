import { projects } from "@/data/projects";

/**
 * Words on the banner towed by the page-long plane.
 * Each phase starts when the plane reaches the section with that id (in page order).
 */
export const flightPhases: { sectionId: string; text: string }[] = [
  { sectionId: "departure", text: "Now boarding · hello, world" },
  { sectionId: "journey", text: "Transfer to the route line" },
  { sectionId: "work", text: `Cruising over ${projects.length} projects` },
  { sectionId: "toolkit", text: "Light turbulence · tools packed" },
  { sectionId: "notes", text: "Scribbling notes · window seat" },
  { sectionId: "contact", text: "Final approach · say hello" },
];

/** Shown once the plane reaches the very end of the page. */
export const flightLanded = "Landed · the journey continues";
