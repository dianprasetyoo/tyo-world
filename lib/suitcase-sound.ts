/**
 * Real suitcase sounds: latches springing open, and the lid landing then latching shut.
 *
 * Clips are cut from "Locking case.wav" by PasekaM on Freesound
 * (https://freesound.org/people/PasekaM/sounds/408510/), released under CC0.
 * They load on first need and are decoded once, then replayed from memory.
 */

type Direction = "open" | "close";

const SOURCES: Record<Direction, string> = {
  open: "/sounds/suitcase-open.wav",
  close: "/sounds/suitcase-close.wav",
};

const VOLUME = 0.7;

let context: AudioContext | null = null;
const buffers = new Map<Direction, Promise<AudioBuffer | null>>();

function getContext() {
  if (typeof window === "undefined" || !("AudioContext" in window)) return null;
  context ??= new AudioContext();
  return context;
}

function load(ctx: AudioContext, direction: Direction) {
  let pending = buffers.get(direction);
  if (!pending) {
    pending = fetch(SOURCES[direction])
      .then((response) => response.arrayBuffer())
      .then((data) => ctx.decodeAudioData(data))
      .catch(() => null); // Sound is a nicety: fail silently.
    buffers.set(direction, pending);
  }
  return pending;
}

/** Starts fetching both clips, e.g. when the pointer nears the button. */
export function preloadSuitcaseSounds() {
  const ctx = getContext();
  if (!ctx) return;
  void load(ctx, "open");
  void load(ctx, "close");
}

/** Plays the suitcase opening or closing. Safe to call on the server: it does nothing. */
export function playSuitcaseLock(direction: Direction) {
  const ctx = getContext();
  if (!ctx) return;
  // Browsers start audio suspended until a user gesture; this runs inside a click.
  if (ctx.state === "suspended") void ctx.resume();

  void load(ctx, direction).then((buffer) => {
    if (!buffer) return;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.value = VOLUME;
    source.connect(gain).connect(ctx.destination);
    source.start();
  });
}
