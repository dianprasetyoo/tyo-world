import { cn } from "@/lib/utils";

/** Top-down airplane silhouette, nose pointing right (east). Rotate it to change heading. */
export function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-5", className)} fill="currentColor">
      <path d="M22 12c0-.8-.8-1.2-2-1.2h-5.5L10 3.5H8l2.5 7.3h-5L3.8 8H2.5l1 4-1 4h1.3l1.7-2.8h5L8 20.5h2l4.5-7.3H20c1.2 0 2-.4 2-1.2Z" />
    </svg>
  );
}
