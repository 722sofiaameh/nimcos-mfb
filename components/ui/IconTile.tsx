import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type IconTileProps = {
  icon: LucideIcon;
  tone?: "default" | "band";
};

export function IconTile({ icon: Icon, tone = "default" }: IconTileProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-input",
        tone === "band" ? "bg-band-raised text-mint" : "bg-surface text-primary-text",
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}
