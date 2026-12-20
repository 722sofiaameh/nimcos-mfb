import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "light";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "font-mono text-caption font-medium tracking-[0.16em] uppercase",
          tone === "light" ? "text-gold" : "text-gold-text",
        )}
      >
        {eyebrow}
      </p>
      <Heading
        className={cn(
          "mt-4 font-display text-[2rem] leading-[1.1] font-bold tracking-[-0.03em] text-balance sm:text-[2.5rem] lg:text-[3rem]",
          tone === "light" ? "text-paper" : "text-text",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-5 text-[1.0625rem] leading-[1.6] text-pretty",
            tone === "light" ? "text-paper-muted" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
