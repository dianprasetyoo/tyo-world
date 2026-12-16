import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { ProjectApps } from "@/components/projects/project-apps";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { Container } from "@/components/ui/container";
import { getCover, getProject, projects } from "@/data/projects";
import { pad } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const cover = getCover(project);

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: cover ? [cover.src] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const position = projects.indexOf(project);
  const next = projects[(position + 1) % projects.length];

  const meta = [
    { label: "Role", value: project.role },
    { label: "Period", value: project.period },
    { label: "Platform", value: project.platforms.join(" + ") },
    { label: "Stack", value: project.stack.join(", ") },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  return (
    <article className="pt-24 md:pt-32">
      <Container>
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 label text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden>←</span> All work
        </Link>

        <Reveal className="mt-10">
          <p className="label text-muted">
            <span className="text-signal">Project {pad(position + 1)}</span> /{" "}
            {pad(projects.length)}
            <span aria-hidden> — </span>
            {project.sector}
          </p>
          <h1 className="mt-4 text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] font-semibold tracking-[-0.06em]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl font-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-tight text-muted italic">
            {project.tagline}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mt-12 grid grid-cols-2 border-y border-ink md:grid-cols-4">
            {meta.map((item) => (
              <div
                key={item.label}
                className="border-b border-line py-5 pr-4 odd:border-r odd:pl-0 even:pl-4 md:border-r md:border-b-0 md:pl-4 md:first:pl-0 md:last:border-r-0 md:odd:pl-4"
              >
                <dt className="label text-muted">{item.label}</dt>
                <dd className="mt-2 text-base leading-snug font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 md:mt-16">
          {project.apps?.length ? (
            <ProjectApps apps={project.apps} />
          ) : (
            <ProjectGallery images={project.images} />
          )}
        </Reveal>

        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <Reveal>
            <h2 className="label text-muted">Overview</h2>
          </Reveal>
          <Reveal className="space-y-6 text-xl leading-relaxed text-pretty md:text-2xl">
            <p className="font-medium">{project.summary}</p>
            {project.description.map((paragraph) => (
              <p key={paragraph} className="text-muted">
                {paragraph}
              </p>
            ))}
          </Reveal>

          {project.highlights.length > 0 ? (
            <>
              <Reveal>
                <h2 className="label text-muted">
                  {project.apps?.length ? "Across every leg" : "What I worked on"}
                </h2>
              </Reveal>
              <Reveal>
                <ol className="border-t border-line">
                  {project.highlights.map((highlight, i) => (
                    <li
                      key={highlight}
                      className="flex gap-6 border-b border-line py-5 text-lg md:text-xl"
                    >
                      <span className="pt-1.5 label text-signal">{pad(i + 1)}</span>
                      {highlight}
                    </li>
                  ))}
                </ol>
              </Reveal>
            </>
          ) : null}

          {project.links?.live || project.links?.repo ? (
            <div className="flex flex-wrap gap-3 md:col-start-2">
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-ink px-5 py-3 label text-paper transition-colors hover:bg-signal hover:text-signal-ink"
                >
                  Visit live site ↗
                </a>
              ) : null}
              {project.links.repo ? (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-ink px-5 py-3 label transition-colors hover:bg-ink hover:text-paper"
                >
                  Source code ↗
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>

      <Link
        href={`/projects/${next.slug}`}
        className="group mt-24 block border-t border-ink bg-paper-2 py-16 transition-colors hover:bg-ink hover:text-paper md:mt-36 md:py-24"
      >
        <Container>
          <p className="label text-muted transition-colors group-hover:text-paper/60">
            Next stop · Project {pad(projects.indexOf(next) + 1)}
          </p>
          <p className="mt-4 flex items-baseline justify-between gap-6 text-[clamp(2.5rem,9vw,8rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
            {next.title}
            <span
              aria-hidden
              className="text-signal transition-transform duration-500 ease-out-expo group-hover:translate-x-4"
            >
              →
            </span>
          </p>
        </Container>
      </Link>
    </article>
  );
}
