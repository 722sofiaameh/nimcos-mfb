import { cn } from "@/lib/cn";

type MrzLineProps = {
  parts: string[];
  className?: string;
};

// The machine-readable line from the passport-style balance card, used as a decorative eyebrow.
export function MrzLine({ parts, className }: MrzLineProps) {
  const line = `${parts.map((part) => part.toUpperCase().replaceAll(" ", "<")).join("<<")}<<<`;
  return (
    <p aria-hidden className={cn("font-mono text-micro tracking-[0.14em] whitespace-nowrap", className)}>
      {line}
    </p>
  );
}
