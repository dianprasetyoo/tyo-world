import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[80dvh] flex-col justify-center pt-24">
      <p className="label text-signal">Error 404 · Unknown platform</p>
      <h1 className="mt-6 text-[clamp(3rem,10vw,9rem)] leading-[0.88] font-semibold tracking-[-0.05em]">
        This train
        <br />
        <span className="font-serif font-normal italic">doesn&apos;t stop here.</span>
      </h1>
      <Link
        href="/"
        className="mt-10 self-start rounded-full bg-ink px-5 py-3 label text-paper transition-colors hover:bg-signal hover:text-signal-ink"
      >
        ← Back to departure
      </Link>
    </Container>
  );
}
