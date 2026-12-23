import { regulatory } from "@/lib/site";
import { cn } from "@/lib/cn";

// Logo paths are resolved in next.config.ts at build time; empty when the file is missing.
const regulators = [
  {
    id: "cbn",
    logo: process.env.REGULATOR_LOGO_CBN,
    name: "Central Bank of Nigeria",
    kicker: "Licensed by",
    text: regulatory.cbn,
  },
  {
    id: "ndic",
    logo: process.env.REGULATOR_LOGO_NDIC,
    name: "Nigeria Deposit Insurance Corporation",
    kicker: "Insured by",
    text: regulatory.ndic,
  },
];

/** The logos are full colour, so they sit on a white chip with clear space of half the logo height. */
function LogoChip({ src, name, size }: { src: string; name: string; size: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-input bg-[#fff]",
        // Padding equals half the logo height: 18px (h-9) and 24px (h-12).
        size === "sm" ? "p-[1.125rem]" : "p-6",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={`${name} logo`} className={cn("w-auto", size === "sm" ? "h-9" : "h-12")} />
    </span>
  );
}

type RegulatorBadgesProps = {
  /** "inline": small "Licensed by / Insured by" row. "rows": logo beside the full sentence. */
  variant: "inline" | "rows";
  tone?: "default" | "light";
  /** Stack each logo above its sentence, for narrow containers. */
  stacked?: boolean;
  className?: string;
};

export function RegulatorBadges({ variant, tone = "default", stacked, className }: RegulatorBadgesProps) {
  const muted = tone === "light" ? "text-paper-muted" : "text-muted";

  if (variant === "inline") {
    return (
      <ul className={cn("flex flex-wrap gap-x-10 gap-y-5", className)}>
        {regulators.map((item) => (
          <li key={item.id} className="flex items-center gap-4">
            <span className={cn("text-caption", muted)}>{item.kicker}</span>
            {item.logo ? (
              <LogoChip src={item.logo} name={item.name} size="sm" />
            ) : (
              <span className="text-label font-semibold">{item.name}</span>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={cn("divide-y", tone === "light" ? "divide-paper-line" : "divide-line", className)}>
      {regulators.map((item) => (
        <li
          key={item.id}
          className={cn(
            "flex flex-col items-start gap-4 py-6 first:pt-0 last:pb-0",
            !stacked && "sm:flex-row sm:items-center sm:gap-8",
          )}
        >
          {item.logo && (
            <span className={cn(!stacked && "sm:w-52 sm:shrink-0")}>
              <LogoChip src={item.logo} name={item.name} size="md" />
            </span>
          )}
          <p className={stacked ? "text-label" : "text-[1.0625rem] leading-[1.6]"}>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
