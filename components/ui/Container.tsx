import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[90.375rem] px-5 sm:px-10 lg:px-14", className)} {...props} />;
}
