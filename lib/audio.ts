/**
 * Shared Web Audio plumbing for the site's small sound effects: one AudioContext, and
 * decoded clips cached by URL so each file is fetched and decoded once.
 */

let context: AudioContext | null = null;
const clips = new Map<string, Promise<AudioBuffer | null>>();

export function getAudioContext() {
  if (typeof window === "undefined" || !("AudioContext" in window)) return null;
  context ??= new AudioContext();
  return context;
}

/** Browsers keep audio suspended until a user gesture; call this from one. */
export function resumeAudio() {
  const ctx = getAudioContext();
  if (ctx?.state === "suspended") void ctx.resume();
  return ctx;
}

export function loadClip(url: string) {
  const ctx = getAudioContext();
  if (!ctx) return Promise.resolve(null);
  let pending = clips.get(url);
  if (!pending) {
    pending = fetch(url)
      .then((response) => response.arrayBuffer())
      .then((data) => ctx.decodeAudioData(data))
      .catch(() => null); // Sound is a nicety: fail silently.
    clips.set(url, pending);
  }
  return pending;
}
