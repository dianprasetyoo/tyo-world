import { Container } from "@/components/ui/container";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-3 py-8 label text-muted md:flex-row md:items-center md:justify-between">
        <p>
          {site.name} — designed &amp; built in {site.location.split(",")[0]}
        </p>
        <p>Next.js · Motion · Tailwind CSS</p>
        <a href="#top" className="transition-colors hover:text-ink">
          Back to departure ↑
        </a>
      </Container>
    </footer>
  );
}
