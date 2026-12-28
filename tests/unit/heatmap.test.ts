import { describe, expect, it } from "vitest";
import { computeStreaks, fillDays, levelForCount, weekdayOf, type HeatDay } from "@/lib/heatmap";

/** Days starting 2026-03-01, one per entry, each entry being that day's count. */
function series(counts: number[]): HeatDay[] {
  return counts.map((count, i) => ({
    date: new Date(Date.UTC(2026, 2, 1 + i)).toISOString().slice(0, 10),
    count,
    level: levelForCount(count),
  }));
}

describe("levelForCount", () => {
  it("rises with the count and tops out at 4", () => {
    expect([0, 1, 2, 3, 4, 5, 40].map(levelForCount)).toEqual([0, 1, 2, 3, 3, 4, 4]);
  });
});

describe("computeStreaks", () => {
  it("finds the longest run and a current run that ends today", () => {
    expect(computeStreaks(series([0, 1, 1, 0, 2, 3, 1]))).toEqual({ current: 3, longest: 3 });
  });

  it("does not break the current streak when only today is empty", () => {
    expect(computeStreaks(series([1, 1, 1, 1, 0]))).toEqual({ current: 4, longest: 4 });
  });

  it("is 0 when both today and yesterday are empty", () => {
    expect(computeStreaks(series([3, 3, 0, 0]))).toEqual({ current: 0, longest: 2 });
  });

  it("keeps the longest run even when it is not the latest", () => {
    expect(computeStreaks(series([1, 1, 1, 1, 1, 0, 1, 0, 0]))).toEqual({ current: 0, longest: 5 });
  });

  it("treats a missing date as a break", () => {
    const days = series([1, 1, 1]);
    days.splice(1, 1);
    expect(computeStreaks(days)).toEqual({ current: 1, longest: 1 });
  });

  it("handles no days and a single day", () => {
    expect(computeStreaks([])).toEqual({ current: 0, longest: 0 });
    expect(computeStreaks(series([5]))).toEqual({ current: 1, longest: 1 });
    expect(computeStreaks(series([0]))).toEqual({ current: 0, longest: 0 });
  });
});

describe("fillDays", () => {
  it("returns consecutive days ending on the end date, with zeros for gaps", () => {
    const days = fillDays({ "2026-03-10": 2, "2026-03-08": 7 }, "2026-03-10", 5);
    expect(days.map((d) => d.date)).toEqual(["2026-03-06", "2026-03-07", "2026-03-08", "2026-03-09", "2026-03-10"]);
    expect(days.map((d) => d.count)).toEqual([0, 0, 7, 0, 2]);
    expect(days.map((d) => d.level)).toEqual([0, 0, 4, 0, 2]);
  });
});

describe("weekdayOf", () => {
  it("gives 0 for a Sunday", () => {
    expect(weekdayOf("2026-12-27")).toBe(0);
    expect(weekdayOf("2026-12-28")).toBe(1);
  });
});
