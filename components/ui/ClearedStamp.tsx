import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type ClearedStampProps = {
  date: string;
  className?: string;
  style?: CSSProperties;
};

export function ClearedStamp({ date, className, style }: ClearedStampProps) {
  return (
    <div
      aria-hidden
      style={style}
      className={cn(
        "inline-flex -rotate-[8deg] flex-col items-center rounded-[0.5rem] border-2 border-gold-text bg-bg/80 p-[3px] text-gold-text",
        className,
      )}
    >
      <span className="flex flex-col items-center rounded-[0.3125rem] border border-gold-text/70 px-4 py-1.5">
        <span className="font-display text-[1.25rem] leading-none font-extrabold tracking-[0.22em]">CLEARED</span>
        <span className="mt-1 font-mono text-micro tracking-[0.16em] uppercase">{date}</span>
      </span>
    </div>
  );
}
