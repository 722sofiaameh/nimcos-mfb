import { cn } from "@/lib/cn";

const radii = Array.from({ length: 16 }, (_, i) => 60 + i * 26);

// Concentric rings borrowed from the balance card pattern.
export function GuillocheRings({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 900 900" fill="none" className={cn("pointer-events-none", className)}>
      {radii.map((r) => (
        <circle key={r} cx="450" cy="450" r={r} stroke="currentColor" strokeWidth="1" />
      ))}
    </svg>
  );
}
