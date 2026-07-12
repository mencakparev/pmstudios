import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.3" />
      <ellipse
        cx="12"
        cy="12"
        rx="7.5"
        ry="2.8"
        stroke="currentColor"
        strokeWidth="1.3"
        transform="rotate(-24 12 12)"
      />
    </svg>
  );
}
