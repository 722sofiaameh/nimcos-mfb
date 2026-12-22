import { site } from "@/lib/site";

export type LaunchConfig = {
  /** Parsed epoch milliseconds of site.launchAt, or null if unset/invalid. */
  launchAtMs: number | null;
  /** e.g. "4 January 2027" (Africa/Lagos), or null. */
  dateLabel: string | null;
  /** e.g. "Monday 4 January 2027" (Africa/Lagos), or null. */
  longDateLabel: string | null;
};

const lagosDateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Lagos",
});

// An explicit offset is required so the moment is unambiguous.
const ISO_WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/;

export function parseLaunchAt(raw: string | null): LaunchConfig {
  const trimmed = raw?.trim() ?? "";
  const ms = ISO_WITH_OFFSET.test(trimmed) ? Date.parse(trimmed) : NaN;
  if (Number.isNaN(ms)) return { launchAtMs: null, dateLabel: null, longDateLabel: null };

  // Built from parts because the punctuation of format() differs between Node and browsers.
  const parts = Object.fromEntries(lagosDateFormatter.formatToParts(ms).map((part) => [part.type, part.value]));
  const dateLabel = `${parts.day} ${parts.month} ${parts.year}`;
  return { launchAtMs: ms, dateLabel, longDateLabel: `${parts.weekday} ${dateLabel}` };
}

export const launch = parseLaunchAt(site.launchAt);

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
