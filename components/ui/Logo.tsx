import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  tone?: "default" | "light";
};

export function Logo({ className, tone = "default" }: LogoProps) {
  if (tone === "light") {
    return (
      <span className={cn("inline-flex items-center", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/nimcos-lockup-dark.svg"
          alt="NIMCOS Microfinance Bank"
          className="h-9 w-auto"
        />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/nimcos-lockup-light.svg"
        alt="NIMCOS Microfinance Bank"
        className="block h-9 w-auto dark:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/nimcos-lockup-dark.svg"
        alt="NIMCOS Microfinance Bank"
        className="hidden h-9 w-auto dark:block"
      />
    </span>
  );
}
