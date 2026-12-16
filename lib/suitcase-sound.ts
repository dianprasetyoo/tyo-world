/**
 * Real suitcase sounds: latches springing open, and the lid landing then latching shut.
 *
 * Clips are cut from "Locking case.wav" by PasekaM on Freesound
 * (https://freesound.org/people/PasekaM/sounds/408510/), released under CC0.
 */

import { loadClip, resumeAudio } from "@/lib/audio";

type Direction = "open" | "close";

const SOURCES: Record<Direction, string> = {
  open: "/sounds/suitcase-open.wav",
  close: "/sounds/suitcase-close.wav",
};

const VOLUME = 0.7;

/** Starts fetching both clips, e.g. when the pointer nears the button. */
export function preloadSuitcaseSounds() {
  void loadClip(SOURCES.open);
  void loadClip(SOURCES.close);
}

/** Plays the suitcase opening or closing. Safe to call on the server: it does nothing. */
export function playSuitcaseLock(direction: Direction) {
  const ctx = resumeAudio();
  if (!ctx) return;

  void loadClip(SOURCES[direction]).then((buffer) => {
    if (!buffer) return;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.value = VOLUME;
    source.connect(gain).connect(ctx.destination);
    source.start();
  });
}
