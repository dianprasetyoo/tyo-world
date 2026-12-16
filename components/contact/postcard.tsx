"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { PostageStamp } from "@/components/ui/postage-stamp";
import { contact } from "@/data/contact";
import { site } from "@/data/site";
import { stamps } from "@/data/stamps";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Phase = "writing" | "posting" | "sent";
type TripId = (typeof contact.trips)[number]["id"];

const PLANE =
  "M22 12c0-.8-.8-1.2-2-1.2h-5.5L10 3.5H8l2.5 7.3h-5L3.8 8H2.5l1 4-1 4h1.3l1.7-2.8h5L8 20.5h2l4.5-7.3H20c1.2 0 2-.4 2-1.2Z";

/** How long the postmark shows before the card flies off. */
const POSTMARK_MS = 900;

function mailtoHref(message: string, name: string, tripId: TripId) {
  const trip = contact.trips.find((item) => item.id === tripId) ?? contact.trips[0];
  const from = name.trim();
  const subject = from ? `${trip.subject} — from ${from}` : trip.subject;
  const body = [contact.postcard.greeting, "", message.trim(), "", contact.postcard.signOff, from]
    .join("\n")
    .trimEnd();
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Round ink cancel mark with the posting date, stamped over the stamp. */
function Postmark({ date }: { date: string }) {
  const id = useId();
  return (
    <motion.svg
      viewBox="0 0 170 100"
      aria-hidden
      initial={{ opacity: 0, scale: 1.7, rotate: -24 }}
      animate={{ opacity: 0.78, scale: 1, rotate: -12 }}
      transition={{ type: "spring", stiffness: 520, damping: 24 }}
      className="pointer-events-none absolute -top-3 -left-16 z-20 w-56 text-route"
    >
      <defs>
        <path id={id} d="M50 50m-35 0a35 35 0 1 1 70 0a35 35 0 1 1-70 0" />
      </defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <text fill="currentColor" className="font-mono text-[8.5px] font-bold tracking-[0.14em]">
        <textPath href={`#${id}`}>POSTED · {date.toUpperCase()} · ON THE ROUTE · </textPath>
      </text>
      <path d={PLANE} fill="currentColor" transform="translate(38 38)" />
      {[26, 40, 54, 68].map((y) => (
        <path
          key={y}
          d={`M100 ${y}q8-6 16 0t16 0t16 0t16 0`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
    </motion.svg>
  );
}

function CopyAddress({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the address is still visible to select by hand.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "rounded-full border border-current/30 px-2.5 py-1 label transition-colors hover:border-signal hover:text-signal",
        className,
      )}
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
    </button>
  );
}

/**
 * A postcard the visitor writes on. Posting it stamps a postmark, sends the card off, and
 * opens the visitor's mail app with the message, name, and trip already filled in.
 */
export function Postcard() {
  const reduceMotion = useReducedMotion();
  const ids = { message: useId(), name: useId(), error: useId() };
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const [phase, setPhase] = useState<Phase>("writing");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [trip, setTrip] = useState<TripId>(contact.trips[0].id);
  const [postedOn, setPostedOn] = useState("");
  const [missing, setMissing] = useState(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const post = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (phase !== "writing") return;
    if (!message.trim()) {
      setMissing(true);
      messageRef.current?.focus();
      return;
    }

    setPostedOn(
      new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    );
    setPhase("posting");
    // Open the mail app right away, inside the click, so browsers do not block it.
    window.location.href = mailtoHref(message, name, trip);
    timer.current = window.setTimeout(() => setPhase("sent"), reduceMotion ? 0 : POSTMARK_MS);
  };

  const writeAnother = () => {
    setMessage("");
    setMissing(false);
    setPhase("writing");
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {phase === "sent" ? (
          <motion.div
            key="sent"
            role="status"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="flex min-h-[24rem] flex-col items-start justify-center gap-6 rounded-sm border border-dashed border-paper/35 p-8 md:p-12"
          >
            <p className="label text-signal">✈ Departed · {postedOn}</p>
            <p className="text-[clamp(2rem,5vw,3.75rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
              {contact.sent.title}{" "}
              <span className="font-serif font-normal tracking-[-0.02em] text-signal italic">
                in flight.
              </span>
            </p>
            <p className="max-w-lg text-lg leading-relaxed text-paper/75">{contact.sent.body}</p>
            <div className="flex flex-wrap items-center gap-3 text-paper/80">
              <span className="label">Mail app didn&apos;t open?</span>
              <a href={`mailto:${site.email}`} className="label underline underline-offset-4">
                {site.email}
              </a>
              <CopyAddress />
            </div>
            <button
              type="button"
              onClick={writeAnother}
              className="mt-2 rounded-full bg-paper px-5 py-3 label text-ink transition-colors hover:bg-signal hover:text-signal-ink"
            >
              Write another postcard ↺
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="card"
            onSubmit={post}
            noValidate
            initial={{ opacity: 0, x: -40, rotate: -4 }}
            animate={{ opacity: 1, x: 0, rotate: -1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: "70%", y: -160, rotate: 14, scale: 0.7 }
            }
            transition={{ duration: 0.7, ease: EASE_OUT }}
            aria-label="Postcard to Dian"
            className="day relative bg-paper text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55),0_2px_0_rgb(0_0_0/0.08)]"
          >
            {/* Thin printed frame, like a real card. */}
            <div className="pointer-events-none absolute inset-2 border border-ink/10" />

            <p className="pt-5 text-center font-mono text-[0.7rem] tracking-[0.5em] text-ink/55 uppercase">
              Post card
            </p>

            <div className="grid gap-8 p-5 pt-4 md:grid-cols-[1.35fr_1fr] md:gap-0 md:p-9 md:pt-5">
              {/* Correspondence side */}
              <div className="md:border-r md:border-ink/20 md:pr-9">
                <p className="label text-ink/50">Correspondence</p>
                <p className="mt-4 font-hand text-2xl" aria-hidden>
                  {contact.postcard.greeting}
                </p>
                <label htmlFor={ids.message} className="sr-only">
                  Your message
                </label>
                <textarea
                  id={ids.message}
                  ref={messageRef}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (missing) setMissing(false);
                  }}
                  disabled={phase !== "writing"}
                  rows={6}
                  required
                  aria-invalid={missing}
                  aria-describedby={missing ? ids.error : undefined}
                  placeholder={contact.postcard.placeholder}
                  className="mt-1 block w-full resize-none bg-[repeating-linear-gradient(transparent_0,transparent_calc(2.25rem-1px),rgb(25_34_74/0.12)_calc(2.25rem-1px),rgb(25_34_74/0.12)_2.25rem)] bg-local font-hand text-xl leading-9 text-ink outline-none placeholder:text-ink/35 focus-visible:outline-none"
                />
                <p
                  id={ids.error}
                  className={cn(
                    "mt-2 label text-signal transition-opacity",
                    missing ? "opacity-100" : "opacity-0",
                  )}
                >
                  A postcard needs a few words first ✎
                </p>
                <p className="mt-2 font-hand text-xl text-ink/70" aria-hidden>
                  {contact.postcard.signOff}
                  <br />
                  <span className="text-ink">{name.trim() || "…"}</span>
                </p>
              </div>

              {/* Address side */}
              <div className="flex flex-col md:pl-9">
                <div className="flex items-start justify-between gap-4">
                  <fieldset className="min-w-0">
                    <legend className="label text-ink/50">The trip is about</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {contact.trips.map((item) => (
                        <label
                          key={item.id}
                          className={cn(
                            "cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-signal",
                            trip === item.id
                              ? "border-ink bg-ink text-paper"
                              : "border-ink/25 hover:border-ink",
                          )}
                        >
                          <input
                            type="radio"
                            name="trip"
                            value={item.id}
                            checked={trip === item.id}
                            onChange={() => setTrip(item.id)}
                            disabled={phase !== "writing"}
                            className="sr-only"
                          />
                          {item.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="relative shrink-0">
                    <div className="grid h-[8.5rem] w-[6.6rem] place-items-center border border-dashed border-ink/30 p-1 text-center label text-[0.55rem] text-ink/40">
                      Place stamp here
                    </div>
                    <div className="absolute inset-0 grid place-items-center">
                      <PostageStamp stamp={stamps.contact} size="sm" rotate={4} />
                    </div>
                    {phase !== "writing" && postedOn ? <Postmark date={postedOn} /> : null}
                  </div>
                </div>

                <dl className="mt-8 space-y-5 md:mt-auto">
                  <div className="flex items-baseline gap-3 border-b border-ink/25 pb-2">
                    <dt className="w-12 shrink-0 label text-ink/50">To</dt>
                    <dd className="text-lg font-semibold">{site.name}</dd>
                  </div>
                  <div className="flex items-baseline gap-3 border-b border-ink/25 pb-2">
                    <dt className="w-12 shrink-0 label text-ink/50">Inbox</dt>
                    <dd className="flex min-w-0 flex-1 items-baseline justify-between gap-2">
                      <a
                        href={`mailto:${site.email}`}
                        className="truncate text-lg underline-offset-4 hover:underline"
                      >
                        {site.email}
                      </a>
                      <CopyAddress className="text-ink/70" />
                    </dd>
                  </div>
                  <div className="flex items-baseline gap-3 border-b border-ink/25 pb-2 focus-within:border-signal">
                    <dt className="w-12 shrink-0 label text-ink/50">
                      <label htmlFor={ids.name}>From</label>
                    </dt>
                    <dd className="min-w-0 flex-1">
                      <input
                        id={ids.name}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        disabled={phase !== "writing"}
                        autoComplete="name"
                        placeholder="Your name"
                        className="w-full bg-transparent font-hand text-xl outline-none placeholder:text-ink/35 focus-visible:outline-none"
                      />
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-dashed border-ink/20 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-9">
              <p className="label text-ink/55">Opens your mail app with this postcard filled in</p>
              <button
                type="submit"
                disabled={phase !== "writing"}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-signal px-6 py-3.5 font-semibold text-signal-ink transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70"
              >
                {phase === "posting" ? "Posting…" : "Post the postcard"}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="size-5 -rotate-45 transition-transform duration-500 ease-out-expo group-hover:rotate-0"
                >
                  <path d={PLANE} fill="currentColor" />
                </svg>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
