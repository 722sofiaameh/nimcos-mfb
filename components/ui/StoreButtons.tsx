import { siteConfig, type StoreId } from "@/config/site";
import { cn } from "@/lib/cn";

type Tone = "dark" | "light";

function AppleIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-current">
      <path d="M16.37 1.43c0 1.14-.5 2.27-1.18 3.08-.74.9-1.99 1.57-2.99 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.57-2.27 1.21-2.98.8-.94 2.14-1.64 3.25-1.68.03.13.05.28.05.43Zm4.56 15.71c-.03.07-.46 1.58-1.52 3.12-.94 1.34-1.94 2.71-3.43 2.71-1.52 0-1.9-.88-3.63-.88-1.7 0-2.3.91-3.67.91-1.38 0-2.33-1.26-3.43-2.8C4 18.38 2.96 15.57 2.96 12.92c0-4.28 2.8-6.55 5.55-6.55 1.45 0 2.68.95 3.6.95.87 0 2.22-1.01 3.9-1.01.62 0 2.89.06 4.38 2.19-.13.09-2.38 1.37-2.38 4.19 0 3.26 2.85 4.42 2.95 4.45Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[1.375rem] fill-current">
      <path d="M3.61 1.81A1.98 1.98 0 0 0 3.1 3.2v17.6c0 .55.18 1.03.5 1.39L13.6 12 3.61 1.81Zm10.7 10.9 2.65 2.65-11.6 6.6c-.4.23-.8.28-1.13.17l10.08-9.42Zm3.62-3.6 3.04 1.73c1.1.62 1.1 1.7 0 2.32l-3.04 1.73L15.03 12l2.9-2.89ZM4.23 1.62c.34-.11.74-.06 1.13.17l11.6 6.6-2.65 2.65L4.23 1.62Z" />
    </svg>
  );
}

const storeDetails = {
  playStore: { Icon: PlayIcon, liveKicker: "Get it on" },
  appStore: { Icon: AppleIcon, liveKicker: "Download on the" },
} satisfies Record<StoreId, { Icon: () => React.JSX.Element; liveKicker: string }>;

function StoreButton({
  id,
  tone,
  forceLive,
  hrefOverride,
}: {
  id: StoreId;
  tone: Tone;
  forceLive?: boolean;
  hrefOverride?: string;
}) {
  const store = siteConfig.stores[id];
  const { Icon, liveKicker } = storeDetails[id];
  const href = (hrefOverride ?? store.href).trim();
  const isLive = (forceLive || !siteConfig.comingSoon) && href !== "";
  const kicker = isLive ? liveKicker : "Coming soon to";

  if (forceLive && !href) return null;

  const className = cn(
    "group relative isolate inline-flex h-14 min-w-[10.5rem] items-center gap-3 overflow-hidden rounded-input px-4",
    tone === "dark" ? "bg-ink text-paper dark:bg-paper dark:text-ink" : "bg-paper text-ink",
    isLive &&
      "transition-transform duration-300 ease-out-soft before:absolute before:inset-0 before:-z-10 before:bg-current before:opacity-0 before:transition-opacity hover:-translate-y-0.5 hover:before:opacity-10",
  );

  const content = (
    <>
      <Icon />
      <span className="flex flex-col text-left leading-none">
        <span className="text-[0.6875rem] font-medium opacity-80">{kicker}</span>
        <span className="mt-1 font-display text-[1.0625rem] font-semibold tracking-[-0.01em]">{store.name}</span>
      </span>
    </>
  );

  if (!isLive) {
    return <span className={className}>{content}</span>;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

type StoreButtonsProps = {
  tone?: Tone;
  className?: string;
  forceLive?: boolean;
  playStoreUrl?: string;
  appStoreUrl?: string;
};

export function StoreButtons({
  tone = "dark",
  className,
  forceLive,
  playStoreUrl,
  appStoreUrl,
}: StoreButtonsProps) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <StoreButton id="playStore" tone={tone} forceLive={forceLive} hrefOverride={playStoreUrl} />
      <StoreButton id="appStore" tone={tone} forceLive={forceLive} hrefOverride={appStoreUrl} />
    </div>
  );
}
