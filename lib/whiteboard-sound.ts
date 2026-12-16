/**
 * Whiteboard sounds that follow the hand: a marker squeaking across the board, and the
 * eraser rubbing it clean. Each is a seamless loop whose volume tracks stroke speed, so
 * it is silent when the hand rests and louder on quick strokes.
 *
 * Marker: "marker on whiteboard" by edctrainer
 * (https://freesound.org/people/edctrainer/sounds/251677/), CC0.
 * Eraser: "STE-009 Erasing a Board.wav" by wizbcn
 * (https://freesound.org/people/wizbcn/sounds/153215/), CC BY 3.0.
 */

import { loadClip, resumeAudio } from "@/lib/audio";

export type WhiteboardTool = "marker" | "eraser";

const SOURCES: Record<WhiteboardTool, string> = {
  marker: "/sounds/whiteboard-marker.wav",
  eraser: "/sounds/whiteboard-eraser.wav",
};

const VOLUME: Record<WhiteboardTool, number> = { marker: 0.55, eraser: 0.5 };
/** Stroke speed (px per ms) at which the sound reaches full volume. */
const FULL_SPEED = 1.2;
/** How long after the last movement the sound fades out, in seconds. */
const IDLE = 0.07;

export function preloadWhiteboardSounds() {
  void loadClip(SOURCES.marker);
  void loadClip(SOURCES.eraser);
}

export type StrokeSound = {
  /** Call on every pointer move with the current speed in px per ms. */
  update: (speed: number) => void;
  stop: () => void;
};

/** Starts a (silent) looping stroke sound; it becomes audible as the hand moves. */
export function startStrokeSound(tool: WhiteboardTool): StrokeSound {
  const ctx = resumeAudio();
  let source: AudioBufferSourceNode | null = null;
  let gain: GainNode | null = null;
  let stopped = false;

  if (ctx) {
    void loadClip(SOURCES[tool]).then((buffer) => {
      if (!buffer || stopped) return;
      source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      gain = ctx.createGain();
      gain.gain.value = 0;
      source.connect(gain).connect(ctx.destination);
      // Start somewhere random in the loop so repeated strokes don't sound identical.
      source.start(0, Math.random() * buffer.duration);
    });
  }

  return {
    update(speed) {
      if (!ctx || !gain || !source) return;
      const level = Math.min(1, speed / FULL_SPEED);
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(level * VOLUME[tool], now, 0.02);
      gain.gain.setTargetAtTime(0, now + IDLE, 0.04);
      source.playbackRate.setTargetAtTime(0.9 + 0.25 * level, now, 0.05);
    },
    stop() {
      stopped = true;
      if (!ctx || !gain || !source) return;
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0, now, 0.03);
      source.stop(now + 0.25);
    },
  };
}
