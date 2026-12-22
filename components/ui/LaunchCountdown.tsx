"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight, X } from "lucide-react";
import {
  FALLBACK_LAUNCH_TEXT,
  LAUNCHING_TODAY_TEXT,
  getLaunchConfig,
  padTwo,
  splitRemainingMs,
  type TimeParts,
} from "@/lib/launch";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StoreButtons } from "@/components/ui/StoreButtons";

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

const config = getLaunchConfig();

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
  onDismiss,
}: {
  state: CountdownState;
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
          {config.launchDateLabel && (
            <span className="sr-only">App launches on {config.launchDateLabel}</span>
          )}

          <span aria-hidden className="hidden size-1.5 shrink-0 rounded-full bg-gold sm:inline-block" />

          {state.phase === "unconfigured" && (
            <>
              <span className="truncate font-medium tracking-[0.01em] text-paper">
                {FALLBACK_LAUNCH_TEXT}
              </span>
              <Link
                href="/#download"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-band-raised/80 px-2.5 py-0.5 text-[0.75rem] font-semibold text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                Get notified
                <ArrowRight className="size-3" strokeWidth={2.25} aria-hidden />
              </Link>
            </>
          )}

          {(state.phase === "pending" || state.phase === "counting") && (
            <>
              <span className="text-paper-muted">App launches in</span>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1.5 font-mono text-[0.8125rem] font-semibold text-gold tabular-nums"
              >
                {state.phase === "counting" ? (
                  <>
                    <span>{state.parts.days}d</span>
                    <span className="opacity-40">:</span>
                    <span>{padTwo(state.parts.hours)}h</span>
                    <span className="opacity-40">:</span>
                    <span>{padTwo(state.parts.minutes)}m</span>
                    <span className="hidden opacity-40 sm:inline">:</span>
                    <span className="hidden sm:inline">{padTwo(state.parts.seconds)}s</span>
                  </>
                ) : (
                  <>
                    <span>--d</span>
                    <span className="opacity-40">:</span>
                    <span>--h</span>
                    <span className="opacity-40">:</span>
                    <span>--m</span>
                    <span className="hidden opacity-40 sm:inline">:</span>
                    <span className="hidden sm:inline">--s</span>
                  </>
                )}
              </span>
              <Link
                href="/#download"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-band-raised/80 px-2.5 py-0.5 text-[0.75rem] font-semibold text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                Get notified
                <ArrowRight className="size-3" strokeWidth={2.25} aria-hidden />
              </Link>
            </>
          )}

          {state.phase === "launched" && (
            <>
              {config.hasStoreUrls ? (
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-gold">Now available</span>
                  {config.playStoreUrl && (
                    <a
                      href={config.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-gold/50 bg-band-raised px-2.5 py-0.5 text-[0.75rem] font-semibold text-paper transition-colors hover:border-gold hover:text-gold"
                    >
                      Google Play
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  {config.appStoreUrl && (
                    <a
                      href={config.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-gold/50 bg-band-raised px-2.5 py-0.5 text-[0.75rem] font-semibold text-paper transition-colors hover:border-gold hover:text-gold"
                    >
                      App Store
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              ) : (
                <span className="font-semibold text-gold">{LAUNCHING_TODAY_TEXT}</span>
              )}
            </>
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

export function LaunchCountdown({
  variant,
  surface = "auto",
  className,
  onDismiss,
}: LaunchCountdownProps) {
  const { state, reducedMotion } = useLaunchCountdown(config.launchAtMs);

  if (variant === "bar") {
    return <BarCountdown state={state} onDismiss={onDismiss} />;
  }

  const effectiveSurface = variant === "section" ? "dark" : surface;

  if (state.phase === "unconfigured") {
    if (variant === "hero") {
      return (
        <div className={cn("flex flex-wrap items-center gap-4", className)}>
          <ButtonLink href="#download">Notify me at launch</ButtonLink>
          <span className="inline-flex items-center gap-2 font-mono text-caption font-medium tracking-[0.12em] text-gold-text uppercase dark:text-gold">
            <span aria-hidden className="h-px w-4 bg-gold/60" />
            {FALLBACK_LAUNCH_TEXT}
          </span>
        </div>
      );
    }

    return (
      <div className={cn(className)}>
        <p className="inline-flex items-center gap-2.5 font-mono text-caption font-medium tracking-[0.14em] text-gold uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-gold" />
          {FALLBACK_LAUNCH_TEXT}
        </p>
      </div>
    );
  }

  if (state.phase === "launched") {
    if (config.hasStoreUrls) {
      return (
        <div className={cn(className)}>
          <p
            className={cn(
              "mb-3 font-mono text-caption font-semibold tracking-[0.14em] uppercase",
              effectiveSurface === "dark" ? "text-gold" : "text-gold-text dark:text-gold",
            )}
          >
            Now available
          </p>
          <StoreButtons
            tone={effectiveSurface === "dark" ? "light" : "dark"}
            forceLive
            playStoreUrl={config.playStoreUrl}
            appStoreUrl={config.appStoreUrl}
          />
        </div>
      );
    }

    return (
      <div className={cn("flex flex-wrap items-center gap-4", className)}>
        {variant === "hero" && <ButtonLink href="#download">Notify me at launch</ButtonLink>}
        <span
          className={cn(
            "inline-flex items-center gap-2 font-mono text-caption font-semibold tracking-[0.14em] uppercase",
            effectiveSurface === "dark" ? "text-gold" : "text-gold-text dark:text-gold",
          )}
        >
          <span aria-hidden className="size-1.5 rounded-full bg-gold" />
          {LAUNCHING_TODAY_TEXT}
        </span>
      </div>
    );
  }

  const parts = state.phase === "counting" ? state.parts : null;
  const units = [
    { label: "Days", value: parts ? String(parts.days).padStart(2, "0") : "--" },
    { label: "Hours", value: parts ? padTwo(parts.hours) : "--" },
    { label: "Minutes", value: parts ? padTwo(parts.minutes) : "--" },
    { label: "Seconds", value: parts ? padTwo(parts.seconds) : "--" },
  ];

  return (
    <div className={cn("space-y-6", className)}>
      {config.launchDateLabel && (
        <p className="sr-only">App launches on {config.launchDateLabel}</p>
      )}

      <div>
        {config.launchDateLabel && (
          <p
            aria-hidden="true"
            className={cn(
              "mb-3 flex items-center gap-2 font-mono text-micro font-medium tracking-[0.16em] uppercase",
              effectiveSurface === "dark" ? "text-paper-muted" : "text-muted",
            )}
          >
            <span className="inline-block size-1.5 rounded-full bg-gold" />
            Launching {config.launchDateLabel} · WAT
          </p>
        )}
        <div aria-hidden="true" className="grid max-w-[26rem] grid-cols-4 gap-2.5 sm:gap-3">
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

      {variant === "hero" && (
        <div>
          <ButtonLink href="#download">Notify me at launch</ButtonLink>
        </div>
      )}
    </div>
  );
}
