import { siteConfig } from "@/config/site";

export const FALLBACK_LAUNCH_TEXT = "Launching February 2027";
export const LAUNCHING_TODAY_TEXT = "Launching today";

export type LaunchConfig = {
  /** Parsed epoch milliseconds of NEXT_PUBLIC_LAUNCH_AT, or null if unset/invalid. */
  launchAtMs: number | null;
  /** Human-readable date in Africa/Lagos, e.g. "16 February 2027", or null if unset/invalid. */
  launchDateLabel: string | null;
  /** Real Google Play URL from env or siteConfig. */
  playStoreUrl: string;
  /** Real App Store URL from env or siteConfig. */
  appStoreUrl: string;
  /** True when at least one real store URL is configured. */
  hasStoreUrls: boolean;
};

const lagosDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Lagos",
});

export function parseLaunchAt(raw: string | undefined): {
  launchAtMs: number | null;
  launchDateLabel: string | null;
} {
  const trimmed = raw?.trim();
  if (!trimmed) return { launchAtMs: null, launchDateLabel: null };

  // Require an ISO-8601 date-time string with explicit timezone offset or Z so it is unambiguous.
  const isoPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/;
  if (!isoPattern.test(trimmed)) return { launchAtMs: null, launchDateLabel: null };

  const ms = Date.parse(trimmed);
  if (Number.isNaN(ms)) return { launchAtMs: null, launchDateLabel: null };

  return {
    launchAtMs: ms,
    launchDateLabel: lagosDateFormatter.format(new Date(ms)),
  };
}

export function getLaunchConfig(): LaunchConfig {
  const { launchAtMs, launchDateLabel } = parseLaunchAt(process.env.NEXT_PUBLIC_LAUNCH_AT);
  const playStoreUrl = (process.env.NEXT_PUBLIC_PLAY_STORE_URL || siteConfig.stores.playStore.href || "").trim();
  const appStoreUrl = (process.env.NEXT_PUBLIC_APP_STORE_URL || siteConfig.stores.appStore.href || "").trim();

  return {
    launchAtMs,
    launchDateLabel,
    playStoreUrl,
    appStoreUrl,
    hasStoreUrls: playStoreUrl.length > 0 || appStoreUrl.length > 0,
  };
}

export type TimeParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export function splitRemainingMs(remainingMs: number): TimeParts {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}
