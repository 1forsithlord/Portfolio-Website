import githubJson from "@/content/github.generated.json";
import leetcodeJson from "@/content/leetcode.generated.json";
import { site } from "@/content/site";
import { computeStreaks, fillDays, type HeatDay } from "@/lib/heatmap";

export interface GitHubActivity {
  days: HeatDay[];
  total: number;
  activeDays: number;
  current: number;
  longest: number;
  /** First and last date of the calendar. The last date counts as "today" for the streak. */
  from: string;
  to: string;
}

export interface LeetCodeActivity {
  username: string;
  solved: { all: number; easy: number; medium: number; hard: number };
  days: HeatDay[];
  submissions: number;
  activeDays: number;
  to: string;
}

const isLevel = (value: unknown): value is HeatDay["level"] =>
  value === 0 || value === 1 || value === 2 || value === 3 || value === 4;

/** The contribution calendar from the build snapshot, with totals and streaks worked out from it. Null if missing or malformed. */
export function getGitHubActivity(): GitHubActivity | null {
  const raw = (githubJson as unknown as { contributions?: { days?: unknown } | null }).contributions?.days;
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const days: HeatDay[] = [];
  for (const entry of raw) {
    if (!Array.isArray(entry)) return null;
    const [date, count, level] = entry as unknown[];
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
    if (typeof count !== "number" || !Number.isInteger(count) || count < 0) return null;
    if (!isLevel(level)) return null;
    days.push({ date, count, level });
  }

  const { current, longest } = computeStreaks(days);
  return {
    days,
    total: days.reduce((sum, day) => sum + day.count, 0),
    activeDays: days.filter((day) => day.count > 0).length,
    current,
    longest,
    from: (days[0] as HeatDay).date,
    to: (days[days.length - 1] as HeatDay).date,
  };
}

/** LeetCode totals and a year of submissions. Null when the username is empty, the snapshot is for someone else, or it is malformed. */
export function getLeetCodeActivity(): LeetCodeActivity | null {
  const snapshot = leetcodeJson as unknown as {
    fetchedAt?: unknown;
    username?: unknown;
    solved?: Record<string, unknown>;
    calendar?: Record<string, unknown>;
  };
  const username: string = site.leetcodeUsername;
  if (username === "" || snapshot.username !== username) return null;
  if (typeof snapshot.fetchedAt !== "string") return null;

  const solved = snapshot.solved;
  const counts = [solved?.all, solved?.easy, solved?.medium, solved?.hard];
  if (!counts.every((n) => typeof n === "number")) return null;

  const calendar: Record<string, number> = {};
  for (const [date, count] of Object.entries(snapshot.calendar ?? {})) {
    if (typeof count !== "number") return null;
    calendar[date] = count;
  }

  const to = snapshot.fetchedAt.slice(0, 10);
  const days = fillDays(calendar, to);
  return {
    username: snapshot.username,
    solved: {
      all: counts[0] as number,
      easy: counts[1] as number,
      medium: counts[2] as number,
      hard: counts[3] as number,
    },
    days,
    submissions: days.reduce((sum, day) => sum + day.count, 0),
    activeDays: days.filter((day) => day.count > 0).length,
    to,
  };
}
