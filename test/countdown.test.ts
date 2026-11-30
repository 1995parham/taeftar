import { describe, expect, it } from "vitest";
import { breakdown, nextEvent } from "../app/utils/countdown";
import { type Coordinates, dayTimes } from "../app/utils/prayer";

const tehran: Coordinates = [35.715298, 51.404343];
const day = new Date("2026-03-01T00:00:00Z");
const today = dayTimes(day, tehran);
const tomorrow = dayTimes(new Date("2026-03-02T00:00:00Z"), tehran);
const minute = 60 * 1000;

describe("nextEvent", () => {
  it("counts to suhoor before fajr", () => {
    const e = nextEvent(new Date(today.fajr.getTime() - minute), tehran);
    expect(e).toEqual({ kind: "suhoor", at: today.fajr });
  });

  it("counts to iftar between fajr and maghrib", () => {
    const e = nextEvent(new Date(today.fajr.getTime() + minute), tehran);
    expect(e).toEqual({ kind: "iftar", at: today.maghrib });
  });

  it("counts to the next suhoor after maghrib, across midnight", () => {
    const e = nextEvent(new Date(today.maghrib.getTime() + minute), tehran);
    expect(e).toEqual({ kind: "suhoor", at: tomorrow.fajr });
  });

  it("counts to the next suhoor just after local midnight", () => {
    // 00:10 in Tehran is 20:40 UTC of the day before.
    const e = nextEvent(new Date("2026-03-01T20:40:00Z"), tehran);
    expect(e).toEqual({ kind: "suhoor", at: tomorrow.fajr });
  });
});

describe("breakdown", () => {
  const ms = (h: number, m: number, s: number) => ((h * 60 + m) * 60 + s) * 1000;

  it("shows hours, minutes and seconds", () => {
    expect(breakdown(ms(2, 5, 9), true)).toEqual([
      { value: 2, unit: "hour" },
      { value: 5, unit: "minute" },
      { value: 9, unit: "second" },
    ]);
  });

  it("keeps all minutes when hours are off", () => {
    expect(breakdown(ms(2, 5, 9), false)).toEqual([
      { value: 125, unit: "minute" },
      { value: 9, unit: "second" },
    ]);
  });

  it("leaves hours out under one hour", () => {
    expect(breakdown(ms(0, 59, 59), true)).toEqual([
      { value: 59, unit: "minute" },
      { value: 59, unit: "second" },
    ]);
  });

  it("never shows a negative time", () => {
    expect(breakdown(-5000, true)).toEqual([
      { value: 0, unit: "minute" },
      { value: 0, unit: "second" },
    ]);
  });
});
