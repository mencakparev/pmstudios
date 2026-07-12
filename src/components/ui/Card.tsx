import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-accent/30 hover:bg-surface sm:p-8",
        className
      )}
    >
      {children}
    </div>
  );
}
