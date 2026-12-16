"use client";

import { AnimatePresence, motion, type PanInfo } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { EASE_OUT } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";
import type { ProjectImage } from "@/types";

const SWIPE_THRESHOLD = 80;

/** Image widths requested for the main stage; phone shots only fill a narrow frame. */
const STAGE_SIZES = {
  wide: "(min-width: 1440px) 1360px, 100vw",
  phone: "(min-width: 768px) 480px, 60vw",
};

/** Blur-up props for next/image when the image has a tiny preview. */
function blurProps(image: ProjectImage) {
  return image.blurDataURL
    ? ({ placeholder: "blur", blurDataURL: image.blurDataURL } as const)
    : ({ placeholder: "empty" } as const);
}

/** Width / height of a phone frame: the screenshot's own, but never narrower than 9 / 21. */
function phoneAspect(image: ProjectImage) {
  if (!image.width || !image.height) return 9 / 16;
  return Math.max(image.width / image.height, 9 / 21);
}

type StageImageProps = {
  image: ProjectImage;
  phone: boolean;
  eager?: boolean;
};

/** One slide on the main stage: a full-bleed image, or a phone frame on a blurred backdrop. */
function StageImage({ image, phone, eager = false }: StageImageProps) {
  const loading = eager ? "eager" : "lazy";

  if (image.frame === "browser") {
    return (
      <div className="absolute inset-0 grid place-items-center px-3 pt-14 pb-3 sm:p-8 md:p-12">
        {image.blurDataURL ? (
          <div
            aria-hidden
            className="absolute inset-0 scale-125 bg-cover bg-center opacity-50 blur-2xl"
            // The backdrop is the image's own tiny preview, so it costs no extra request.
            style={{ backgroundImage: `url(${image.blurDataURL})` }}
          />
        ) : null}
        <div className="relative w-full overflow-hidden rounded-lg border border-ink/70 bg-paper shadow-[0_24px_50px_-18px_rgb(0_0_0/0.5)]">
          <div aria-hidden className="flex items-center gap-1.5 border-b border-ink/15 px-3 py-2">
            <span className="size-2 rounded-full bg-signal" />
            <span className="size-2 rounded-full bg-sun" />
            <span className="size-2 rounded-full bg-route" />
            <span className="ml-3 h-3 flex-1 rounded-full bg-ink/10 sm:max-w-sm" />
          </div>
          <div
            className="relative"
            // Keeps the screenshot's own proportions inside the frame.
            style={{ aspectRatio: `${image.width ?? 16} / ${image.height ?? 9}` }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading={loading}
              fetchPriority={eager ? "high" : "auto"}
              sizes="(min-width: 1440px) 1280px, 100vw"
              draggable={false}
              {...blurProps(image)}
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (!phone) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading={loading}
        fetchPriority={eager ? "high" : "auto"}
        sizes={STAGE_SIZES.wide}
        draggable={false}
        {...blurProps(image)}
        className={image.fit === "contain" ? "object-contain p-6" : "object-cover"}
      />
    );
  }

  return (
    <div className="absolute inset-0 grid place-items-center pt-16 pb-6 sm:py-8">
      {image.blurDataURL ? (
        <div
          aria-hidden
          className="absolute inset-0 scale-125 bg-cover bg-center opacity-50 blur-2xl"
          // The backdrop is the image's own tiny preview, so it costs no extra request.
          style={{ backgroundImage: `url(${image.blurDataURL})` }}
        />
      ) : null}
      <div
        className="relative h-full overflow-hidden rounded-[1.75rem] border-[7px] border-ink bg-ink shadow-[0_24px_50px_-18px_rgb(0_0_0/0.55)]"
        // Follows the screenshot's own shape; very long captures are cropped at the bottom.
        style={{ aspectRatio: phoneAspect(image) }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading={loading}
          fetchPriority={eager ? "high" : "auto"}
          sizes={STAGE_SIZES.phone}
          draggable={false}
          {...blurProps(image)}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

const slide = {
  enter: (direction: number) => ({ x: `${direction * 30}%`, opacity: 0 }),
  center: { x: "0%", opacity: 1 },
  exit: (direction: number) => ({ x: `${direction * -30}%`, opacity: 0 }),
};

function useGalleryIndex(length: number) {
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);

  /** Move relative to the current image, wrapping around at both ends. */
  const step = useCallback(
    (delta: number) => setState(([current]) => [(current + delta + length) % length, delta]),
    [length],
  );

  /** Jump to a specific image. */
  const go = useCallback(
    (next: number) => setState(([current]) => [next, next >= current ? 1 : -1]),
    [],
  );

  return { index, direction, step, go };
}

function handleSwipe(info: PanInfo, step: (delta: number) => void) {
  if (info.offset.x < -SWIPE_THRESHOLD) step(1);
  else if (info.offset.x > SWIPE_THRESHOLD) step(-1);
}

type LightboxProps = {
  images: ProjectImage[];
  index: number;
  direction: number;
  step: (delta: number) => void;
  onClose: () => void;
};

function Lightbox({ images, index, direction, step, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const image = images[index];

  // Lock page scroll and move focus into the dialog while it is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${images.length}: ${image.alt}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[90] flex flex-col bg-[#0d0c0a]/95 text-[#eee7d9]"
    >
      <div className="flex items-center justify-between p-5 label">
        <span>
          {pad(index + 1)} / {pad(images.length)}
          {image.caption ? <span className="ml-4 text-[#eee7d9]/60">{image.caption}</span> : null}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="rounded-full border border-current px-4 py-2 transition-colors hover:bg-[#eee7d9] hover:text-[#0d0c0a]"
        >
          Close · Esc
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: EASE_OUT }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => handleSwipe(info, step)}
            className="absolute inset-4 cursor-grab active:cursor-grabbing md:inset-x-24"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={image.frame === "phone" ? "(min-width: 768px) 45vw, 100vw" : "100vw"}
              draggable={false}
              {...blurProps(image)}
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => step(-1)}
              className="absolute top-1/2 left-4 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-current transition-colors hover:bg-[#ff6a3d] hover:text-[#0d0c0a] md:grid"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
              className="absolute top-1/2 right-4 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-current transition-colors hover:bg-[#ff6a3d] hover:text-[#0d0c0a] md:grid"
            >
              →
            </button>
          </>
        ) : null}
      </div>
    </motion.div>
  );
}

type ProjectGalleryProps = {
  images: ProjectImage[];
};

/** Main stage with swipe/arrow navigation, a thumbnail strip, and a fullscreen lightbox. */
export function ProjectGallery({ images }: ProjectGalleryProps) {
  const { index, direction, step, go } = useGalleryIndex(images.length);
  const [open, setOpen] = useState(false);

  if (images.length === 0) return null;
  const image = images[index];
  // Framed sets get a taller stage on small screens so the controls clear the frame.
  const phone = images.every((item) => item.frame === "phone");
  const browser = !phone && images.some((item) => item.frame === "browser");
  // Neighbours load quietly in the background so the next swipe is instant.
  const neighbours =
    images.length > 1
      ? [images[(index + 1) % images.length], images[(index - 1 + images.length) % images.length]]
      : [];

  return (
    <div>
      <div
        className={cn(
          "relative overflow-hidden rounded-md border border-ink bg-paper-2",
          phone && "aspect-[4/5] sm:aspect-[16/10]",
          browser && "aspect-[4/3] sm:aspect-[16/10]",
          !phone && !browser && "aspect-[16/10]",
        )}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: EASE_OUT }}
            drag={images.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => handleSwipe(info, step)}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <StageImage image={image} phone={phone} eager={index === 0} />
          </motion.div>
        </AnimatePresence>

        <div aria-hidden className="pointer-events-none invisible absolute inset-0">
          {neighbours.map((item) => (
            <Image
              key={item.src}
              src={item.src}
              alt=""
              fill
              loading="eager"
              fetchPriority="low"
              sizes={phone ? STAGE_SIZES.phone : STAGE_SIZES.wide}
            />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/50 to-transparent p-4 label text-white">
          <span>
            {pad(index + 1)} / {pad(images.length)}
            {image.caption ? <span className="ml-3 opacity-80">{image.caption}</span> : null}
          </span>
        </div>

        <div className="absolute top-4 right-4 flex gap-2">
          {images.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => step(-1)}
                className="grid size-10 place-items-center rounded-full bg-paper text-ink transition-colors hover:bg-signal hover:text-signal-ink"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => step(1)}
                className="grid size-10 place-items-center rounded-full bg-paper text-ink transition-colors hover:bg-signal hover:text-signal-ink"
              >
                →
              </button>
            </>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full bg-paper px-4 label text-ink transition-colors hover:bg-signal hover:text-signal-ink"
          >
            Expand ⤢
          </button>
        </div>
      </div>

      {images.length > 1 ? (
        <ul
          className={cn(
            "mt-4 grid gap-3",
            phone ? "grid-cols-4 sm:grid-cols-8" : "grid-cols-4 md:grid-cols-6",
          )}
        >
          {images.map((thumb, i) => (
            <li key={thumb.src}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Show image ${i + 1}: ${thumb.alt}`}
                aria-current={i === index}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-sm border border-line bg-paper-2",
                  phone ? "aspect-[9/16]" : "aspect-[16/10]",
                )}
              >
                <Image
                  src={thumb.src}
                  alt=""
                  fill
                  sizes={phone ? "120px" : "200px"}
                  {...blurProps(thumb)}
                  className={cn(
                    "object-cover object-top transition duration-500",
                    i === index ? "opacity-100" : "opacity-50 grayscale group-hover:opacity-90",
                  )}
                />
                {i === index ? (
                  <motion.span
                    layoutId="gallery-thumb"
                    className="absolute inset-0 rounded-sm ring-2 ring-signal ring-inset"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <AnimatePresence>
        {open ? (
          <Lightbox
            images={images}
            index={index}
            direction={direction}
            step={step}
            onClose={() => setOpen(false)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
