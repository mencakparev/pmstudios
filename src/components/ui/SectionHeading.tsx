import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  kicker: string;
  heading: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ kicker, heading, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" && "items-center text-center", className)}>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{kicker}</span>
      <h2 className="text-balance text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
    </div>
  );
}
