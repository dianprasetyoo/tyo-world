import { Postcard } from "@/components/contact/postcard";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Runway } from "@/components/ui/runway";
import { contact } from "@/data/contact";
import { site, socials } from "@/data/site";
import { pad } from "@/lib/utils";

/** Other ways in, drawn as small ticket stubs with a perforated tear line. */
function ConnectingFlights() {
  const links = [
    ...socials.map((social) => ({ label: social.label, detail: social.handle, href: social.href })),
    { label: "Resume", detail: "PDF · the full itinerary", href: site.resume },
  ];

  return (
    <div className="mt-14">
      <p className="label text-paper/60">Connecting flights</p>
      <ul className="mt-4 grid gap-3">
        {links.map((link, index) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group relative flex items-stretch rounded-xl border border-paper/20 transition-colors hover:border-signal focus-visible:border-signal"
            >
              <span className="flex flex-1 items-baseline gap-4 px-5 py-4">
                <span className="label text-signal">{pad(index + 1)}</span>
                <span>
                  <span className="block text-xl font-semibold">{link.label}</span>
                  <span className="mt-0.5 block label text-paper/55">{link.detail}</span>
                </span>
              </span>
              {/* Tear line with punched notches top and bottom. */}
              <span aria-hidden className="relative border-l border-dashed border-paper/25">
                <span className="absolute -top-px -left-2 h-2 w-4 rounded-b-full border border-t-0 border-paper/20 bg-ink transition-colors group-hover:border-signal" />
                <span className="absolute -bottom-px -left-2 h-2 w-4 rounded-t-full border border-b-0 border-paper/20 bg-ink transition-colors group-hover:border-signal" />
              </span>
              <span className="flex w-20 flex-col items-center justify-center gap-1 label">
                <span className="text-paper/55">Board</span>
                <span
                  aria-hidden
                  className="text-lg transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
                >
                  ↗
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="night relative overflow-x-clip bg-ink pt-24 pb-[calc(20vh-2.5rem)] text-paper md:pt-36 md:pb-[calc(20vh-3rem)]"
    >
      <Container className="relative">
        <div className="flex items-baseline justify-between gap-4 border-b border-paper/40 pb-3 label">
          <span>
            <span className="text-signal">05</span> / Next stop
          </span>
          <span className="flex items-center gap-2 text-paper/70">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60 motion-reduce:animate-none" />
              <span className="relative size-2 rounded-full bg-signal" />
            </span>
            {contact.status}
          </span>
        </div>

        <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <Reveal>
              <h2 className="text-[clamp(3rem,9vw,8rem)] leading-[0.88] font-semibold tracking-[-0.05em]">
                Where to
                <br />
                <span className="font-serif font-normal tracking-[-0.03em] text-signal italic">
                  next?
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/75 md:text-xl">
                {contact.intro}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ConnectingFlights />
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:pt-6">
            <Postcard />
          </Reveal>
        </div>

        <Runway
          kind="landing"
          className="mt-24 md:mt-32"
          labelClassName="text-paper/45"
          tarmacClassName="bg-black/25"
          start="Final approach"
          end={
            <>
              Touchdown<span className="hidden sm:inline"> · thanks for flying along</span>
            </>
          }
        />
      </Container>
    </section>
  );
}
