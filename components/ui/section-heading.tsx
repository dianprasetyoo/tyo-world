import { Reveal } from "@/components/motion/reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  aside?: React.ReactNode;
  /** Optional sticker (e.g. a postage stamp) stuck beside the heading on larger screens. */
  sticker?: React.ReactNode;
  children: React.ReactNode;
};

/** Ticket-style rule with an index, followed by a large editorial heading. */
export function SectionHeading({ index, label, aside, sticker, children }: SectionHeadingProps) {
  return (
    <header className="relative mb-14 md:mb-20">
      {sticker ? (
        <div className="absolute top-12 right-2 hidden md:block lg:right-10">{sticker}</div>
      ) : null}
      <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3 label">
        <span>
          <span className="text-signal">{index}</span> / {label}
        </span>
        {aside ? <span className="text-muted">{aside}</span> : null}
      </div>
      <Reveal>
        <h2 className="mt-8 max-w-4xl text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
          {children}
        </h2>
      </Reveal>
    </header>
  );
}
