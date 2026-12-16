import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { PostageStamp } from "@/components/ui/postage-stamp";
import { site, socials } from "@/data/site";
import { stamps } from "@/data/stamps";

export function Contact() {
  const links = [
    ...socials.map((social) => ({ label: social.label, detail: social.handle, href: social.href })),
    { label: "Résumé", detail: "PDF · 2026", href: site.resume },
  ];

  return (
    <section
      id="contact"
      className="night relative overflow-x-clip bg-ink py-24 text-paper md:py-36"
    >
      <Container className="relative">
        <div className="absolute top-36 right-16 hidden lg:block">
          <PostageStamp stamp={stamps.contact} size="lg" rotate={6} />
        </div>
        <div className="flex items-baseline justify-between gap-4 border-b border-paper/40 pb-3 label">
          <span>
            <span className="text-signal">05</span> / Next stop
          </span>
          <span className="text-paper/60">{site.location}</span>
        </div>

        <Reveal>
          <h2 className="mt-10 text-[clamp(3rem,10vw,9rem)] leading-[0.88] font-semibold tracking-[-0.05em]">
            The route
            <br />
            <span className="font-serif font-normal tracking-[-0.03em] text-signal italic">
              continues.
            </span>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/75 md:text-xl">
            Building something on the web or mobile? I&apos;m happy to talk about frontend
            architecture, product work, or a seat on your team.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-baseline gap-4 text-[clamp(1.5rem,5vw,4rem)] font-semibold tracking-[-0.03em]"
          >
            <span className="bg-[linear-gradient(var(--signal),var(--signal))] bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_3px]">
              {site.email}
            </span>
            <span
              aria-hidden
              className="-rotate-45 transition-transform duration-500 ease-out-expo group-hover:rotate-0"
            >
              →
            </span>
          </a>
        </Reveal>

        <ul className="mt-16 grid border-t border-paper/20 md:grid-cols-3">
          {links.map((link) => (
            <li
              key={link.label}
              className="border-b border-paper/20 md:border-r md:last:border-r-0"
            >
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-6 md:px-6 md:first:pl-0"
              >
                <span>
                  <span className="block text-2xl font-semibold">{link.label}</span>
                  <span className="mt-1 block label text-paper/60">{link.detail}</span>
                </span>
                <span
                  aria-hidden
                  className="text-xl transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-signal"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
