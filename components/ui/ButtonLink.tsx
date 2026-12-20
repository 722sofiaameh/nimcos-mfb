import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "text" | "textLight";

const variants: Record<Variant, string> = {
  primary: "h-12 rounded-full bg-primary px-6 text-on-primary",
  secondary: "h-12 rounded-full bg-surface px-6 text-text",
  text: "text-primary-text",
  textLight: "text-mint",
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  arrow?: boolean;
};

export function ButtonLink({ variant = "primary", arrow, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden font-semibold text-body",
        (variant === "primary" || variant === "secondary") &&
          "before:absolute before:inset-0 before:-z-10 before:bg-current before:opacity-0 before:transition-opacity hover:before:opacity-10",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          strokeWidth={1.75}
          className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
