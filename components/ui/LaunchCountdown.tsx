"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight, X } from "lucide-react";
import { hasAppLinks, officeShort, site } from "@/lib/site";
import { launch, padTwo, splitRemainingMs, type TimeParts } from "@/lib/launch";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StoreBadges } from "@/components/ui/StoreBadges";

export type LaunchCountdownVariant = "bar" | "hero" | "section";

type LaunchCountdownProps = {
  variant: LaunchCountdownVariant;
  /** Use "dark" when placed on a permanently dark surface (e.g. bg-primary band). */
  surface?: "auto" | "dark";
  className?: string;
  /** Optional callback when the dismissible bar is closed. */
  onDismiss?: () => void;
};

const BAR_DISMISS_KEY = "nimcos-launch-bar-dismissed";
const BAR_DISMISS_EVENT = "nimcos-launch-bar-change";

const OPENS_ON_TEXT = `${site.brandName} opens on ${launch.longDateLabel}`;
const OPENS_IN_TEXT = `${site.brandName} opens in`;
const OPEN_TEXT = hasAppLinks
  ? "We're open. Get the app"
  : `We're open. Visit us at ${officeShort}. The app is coming soon.`;

function subscribeReducedMotion(onChange: () => void): () => void {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerFalse(): boolean {
  return false;
}

function subscribeBarDismissed(onChange: () => void): () => void {
  window.addEventListener(BAR_DISMISS_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(BAR_DISMISS_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getBarDismissedSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(BAR_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function writeBarDismissed(): void {
  try {
    window.sessionStorage.setItem(BAR_DISMISS_KEY, "1");
  } catch {
    // Ignore storage failures in restricted browsing modes.
  }
  window.dispatchEvent(new Event(BAR_DISMISS_EVENT));
}

type CountdownState =
  | { phase: "unconfigured" }
  | { phase: "pending" }
  | { phase: "counting"; parts: TimeParts }
  | { phase: "launched" };

function useLaunchCountdown(launchAtMs: number | null): {
  state: CountdownState;
  reducedMotion: boolean;
} {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerFalse,
  );
  const [state, setState] = useState<CountdownState>(() =>
    launchAtMs === null ? { phase: "unconfigured" } : { phase: "pending" },
  );

  useEffect(() => {
    if (launchAtMs === null) return;

    let timerId: number | null = null;
    let frameId: number | null = null;

    const update = () => {
      const remaining = launchAtMs - Date.now();
      if (remaining <= 0) {
        setState({ phase: "launched" });
        if (timerId !== null) {
          window.clearInterval(timerId);
          timerId = null;
        }
        return false;
      }
      setState({ phase: "counting", parts: splitRemainingMs(remaining) });
      return true;
    };

    const startTicking = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
      if (document.visibilityState !== "visible") return;
      frameId = window.requestAnimationFrame(() => {
        if (!update()) return;
        const stepMs = reducedMotion ? 60_000 : 1_000;
        timerId = window.setInterval(update, stepMs);
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        startTicking();
      } else {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
        if (timerId !== null) {
          window.clearInterval(timerId);
          timerId = null;
        }
      }
    };

    startTicking();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      if (timerId !== null) window.clearInterval(timerId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [launchAtMs, reducedMotion]);

  return { state, reducedMotion };
}

function UnitTile({
  value,
  label,
  surface,
  reducedMotion,
}: {
  value: string;
  label: string;
  surface: "auto" | "dark";
  reducedMotion: boolean;
}) {
  const isDark = surface === "dark";

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden rounded-[0.875rem] border px-2.5 py-3.5 sm:px-4 sm:py-4",
        isDark
          ? "border-gold/35 bg-night text-gold shadow-[inset_0_1px_0_rgba(201,162,39,0.18)]"
          : "border-gold/50 bg-paper text-ink shadow-[0_1px_2px_rgba(18,26,22,0.04),0_0.375rem_1.125rem_rgba(18,26,22,0.06),inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-gold/35 dark:bg-night dark:text-gold dark:shadow-[inset_0_1px_0_rgba(201,162,39,0.18)]",
      )}
    >
      {/* Subtle passport data-page top hairline accent */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-3 top-0 h-[1.5px] rounded-full",
          isDark ? "bg-gold/45" : "bg-gold/55 dark:bg-gold/45",
        )}
      />
      <span
        key={reducedMotion ? "static" : value}
        className={cn(
          "font-mono text-[1.625rem] leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[2.125rem]",
          !reducedMotion && "animate-digit-tick",
        )}
      >
        {value}
      </span>
      <span
        aria-hidden
        className={cn(
          "my-2 h-px w-7",
          isDark ? "bg-gold/25" : "bg-gold/35 dark:bg-gold/25",
        )}
      />
      <span
        className={cn(
          "font-sans text-[0.75rem] leading-none font-semibold tracking-[0.14em] [font-variant-caps:all-small-caps]",
          isDark ? "text-paper-muted" : "text-muted dark:text-paper-muted",
        )}
      >
        {label}
      </span>
    </div>
  );
}

function BarCountdown({
  state,
  reducedMotion,
  onDismiss,
}: {
  state: CountdownState;
  reducedMotion: boolean;
  onDismiss?: () => void;
}) {
  const dismissed = useSyncExternalStore(
    subscribeBarDismissed,
    getBarDismissedSnapshot,
    getServerFalse,
  );

  if (dismissed) return null;

  const handleDismiss = () => {
    writeBarDismissed();
    onDismiss?.();
  };

  return (
    <div
      role="region"
      aria-label="App launch announcement"
      className="relative flex h-10 w-full items-center border-b border-gold/20 bg-night text-paper"
    >
      <div className="mx-auto flex w-full max-w-[90.375rem] items-center justify-between gap-3 px-4 sm:px-10 lg:px-14">
        <div className="flex min-w-0 flex-1 items-center justify-center gap-x-3 overflow-hidden text-[0.8125rem] whitespace-nowrap">
          <span aria-hidden className="hidden size-1.5 shrink-0 rounded-full bg-gold sm:inline-block" />

          {state.phase === "unconfigured" && (
            <span className="truncate font-medium tracking-[0.01em] text-paper">{site.launchFallbackText}</span>
          )}

          {state.phase === "pending" && <span className="truncate text-paper-muted">{OPENS_ON_TEXT}</span>}

          {state.phase === "counting" && (
            <>
              <span className="sr-only">{OPENS_ON_TEXT}</span>
              <span aria-hidden className="text-paper-muted">
                {OPENS_IN_TEXT}
              </span>
              <span
                aria-hidden
                className="inline-flex items-center gap-1.5 font-mono text-[0.8125rem] font-semibold text-gold tabular-nums"
              >
                <span>{state.parts.days}d</span>
                <span className="opacity-40">:</span>
                <span>{padTwo(state.parts.hours)}h</span>
                <span className="opacity-40">:</span>
                <span>{padTwo(state.parts.minutes)}m</span>
                {!reducedMotion && (
                  <>
                    <span className="hidden opacity-40 sm:inline">:</span>
                    <span className="hidden sm:inline">{padTwo(state.parts.seconds)}s</span>
                  </>
                )}
              </span>
            </>
          )}

          {state.phase === "launched" ? (
            hasAppLinks ? (
              <Link href="/#download" className="truncate font-semibold text-gold hover:underline">
                {OPEN_TEXT}
              </Link>
            ) : (
              <span className="truncate font-semibold text-gold">{OPEN_TEXT}</span>
            )
          ) : (
            <Link
              href="/#download"
              className="hidden shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-band-raised/80 px-2.5 py-0.5 text-[0.75rem] font-semibold text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink min-[26rem]:inline-flex"
            >
              Get notified
              <ArrowRight className="size-3" strokeWidth={2.25} aria-hidden />
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss launch announcement"
          className="grid size-7 shrink-0 place-items-center rounded-full text-paper-muted transition-colors hover:bg-band-raised hover:text-paper"
        >
          <X className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

/** Hero eyebrow: "Opening 4 January 2027" until launch, then "Now open". */
export function LaunchEyebrow() {
  const { state } = useLaunchCountdown(launch.launchAtMs);
  if (state.phase === "launched") return "Now open";
  return launch.dateLabel ? `Opening ${launch.dateLabel}` : site.launchFallbackText;
}

export function LaunchCountdown({ variant, surface = "auto", className, onDismiss }: LaunchCountdownProps) {
  const { state, reducedMotion } = useLaunchCountdown(launch.launchAtMs);

  if (variant === "bar") {
    return <BarCountdown state={state} reducedMotion={reducedMotion} onDismiss={onDismiss} />;
  }

  const effectiveSurface = variant === "section" ? "dark" : surface;
  const labelClass = cn(
    "flex items-center gap-2.5 text-label font-semibold",
    effectiveSurface === "dark" ? "text-gold" : "text-gold-text dark:text-gold",
  );
  const dot = <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-gold" />;
  const notifyButton = variant === "hero" && !hasAppLinks && (
    <ButtonLink href="#download">Notify me at launch</ButtonLink>
  );

  if (state.phase === "unconfigured" || state.phase === "launched") {
    return (
      <div className={cn("space-y-5", className)}>
        <p className={labelClass}>
          {dot}
          {state.phase === "launched" ? OPEN_TEXT : site.launchFallbackText}
        </p>
        {/* The download section shows its own badges. */}
        {variant === "hero" && <StoreBadges />}
        {notifyButton}
      </div>
    );
  }

  const parts = state.phase === "counting" ? state.parts : null;
  const units = [
    { label: "Days", value: parts ? padTwo(parts.days) : "--" },
    { label: "Hours", value: parts ? padTwo(parts.hours) : "--" },
    { label: "Minutes", value: parts ? padTwo(parts.minutes) : "--" },
    // Updates once a minute under reduced motion, so seconds would be wrong.
    ...(reducedMotion ? [] : [{ label: "Seconds", value: parts ? padTwo(parts.seconds) : "--" }]),
  ];

  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <p className="sr-only">{OPENS_ON_TEXT}</p>
        <p aria-hidden className={cn("mb-3", labelClass)}>
          {dot}
          {parts ? OPENS_IN_TEXT : OPENS_ON_TEXT}
        </p>
        <div aria-hidden className="grid max-w-[26rem] grid-cols-4 gap-2.5 sm:gap-3">
          {units.map((unit) => (
            <UnitTile
              key={unit.label}
              value={unit.value}
              label={unit.label}
              surface={effectiveSurface}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
      {variant === "hero" && <StoreBadges />}
      {notifyButton}
    </div>
  );
}
