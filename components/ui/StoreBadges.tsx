import { hasAppLinks, site } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Official, unmodified store badges. Renders nothing until an app link is set. */
export function StoreBadges({ className }: { className?: string }) {
  if (!hasAppLinks) return null;
  const { android, ios } = site.appLinks;

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {android && (
        <a href={android} target="_blank" rel="noopener noreferrer" className="inline-block">
          {/* Google's artwork includes its required clear space, so it is taller than Apple's at the same badge size. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/badges/google-play.png" alt="Get it on Google Play" width={646} height={250} className="-mx-2 h-[4.5rem] w-auto" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {ios && (
        <a href={ios} target="_blank" rel="noopener noreferrer" className="inline-block p-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/badges/app-store.svg" alt="Download on the App Store" width={120} height={40} className="h-12 w-auto" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}
