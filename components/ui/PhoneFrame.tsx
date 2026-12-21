import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type PhoneFrameProps = {
  children: ReactNode;
  className?: string;
};

export function PhoneFrame({ children, className }: PhoneFrameProps) {
  return (
    <div className={cn("relative self-start rounded-[14%/6.4%] bg-bezel p-[3.4%] shadow-card", className)}>
      <div className="relative aspect-[720/1571] overflow-hidden rounded-[11%/5%] bg-bg">{children}</div>
    </div>
  );
}
