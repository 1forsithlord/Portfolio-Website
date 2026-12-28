import { describe, expect, it } from "vitest";
import { getGitHubActivity, getLeetCodeActivity } from "@/lib/profile-stats";

// These run against the committed snapshots, so they catch the all-one-colour heatmap and wrong totals.
describe("GitHub activity snapshot", () => {
  const activity = getGitHubActivity();

  it("exists and covers about a year of consecutive days", () => {
    expect(activity).not.toBeNull();
    expect(activity?.days.length).toBeGreaterThanOrEqual(364);
    const dates = activity?.days.map((d) => Date.parse(d.date)) ?? [];
    for (let i = 1; i < dates.length; i += 1) expect((dates[i] as number) - (dates[i - 1] as number)).toBe(86_400_000);
  });

  it("gives level 0 to empty days and 1 to 4 to active days", () => {
    for (const day of activity?.days ?? []) expect(day.level === 0).toBe(day.count === 0);
  });

  it("has a real spread of levels, not a single colour", () => {
    const levels = new Set((activity?.days ?? []).map((d) => d.level));
    expect(levels.has(0)).toBe(true);
    expect(levels.size).toBeGreaterThanOrEqual(3);
  });

  it("has totals and streaks that agree with the days", () => {
    expect(activity?.total).toBe((activity?.days ?? []).reduce((sum, d) => sum + d.count, 0));
    expect(activity?.activeDays).toBe((activity?.days ?? []).filter((d) => d.count > 0).length);
    expect(activity?.longest).toBeGreaterThanOrEqual(activity?.current ?? 0);
    expect(activity?.longest).toBeGreaterThan(0);
  });
});

describe("LeetCode activity snapshot", () => {
  const activity = getLeetCodeActivity();

  it("exists for the configured username", () => {
    expect(activity).not.toBeNull();
  });

  it("has solved counts that add up", () => {
    const solved = activity?.solved;
    expect(solved?.all).toBe((solved?.easy ?? 0) + (solved?.medium ?? 0) + (solved?.hard ?? 0));
  });

  it("has a year of days with real levels", () => {
    expect(activity?.days).toHaveLength(365);
    expect(new Set((activity?.days ?? []).map((d) => d.level)).size).toBeGreaterThanOrEqual(3);
  });
});
