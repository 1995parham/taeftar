import { describe, expect, it } from "vitest";
import { prayTimes } from "../app/lib/praytimes";
import { type Coordinates, dayTimes, nearbyDays, solarDate } from "../app/utils/prayer";

const tehran: Coordinates = [35.715298, 51.404343];
const vancouver: Coordinates = [49.2827, -123.1207];

/** HH:MM of a moment in Tehran time (UTC+3:30, no daylight saving time). */
function tehranClock(t: Date): string {
  const shifted = new Date(t.getTime() + 3.5 * 60 * 60 * 1000);
  return shifted.toISOString().slice(11, 16);
}

describe("solarDate", () => {
  it("is the next day in Tehran when it is 22:00 UTC", () => {
    expect(solarDate(new Date("2026-03-01T22:00:00Z"), tehran).toISOString()).toBe(
      "2026-03-02T00:00:00.000Z",
    );
  });

  it("is the day before in Vancouver when it is 03:00 UTC", () => {
    expect(solarDate(new Date("2026-03-02T03:00:00Z"), vancouver).toISOString()).toBe(
      "2026-03-01T00:00:00.000Z",
    );
  });
});

describe("dayTimes", () => {
  it("matches PrayTimes in the Tehran time zone", () => {
    for (const day of ["2026-02-20", "2026-06-21", "2026-12-21"]) {
      const date = new Date(`${day}T00:00:00Z`);
      const [y, m, d] = day.split("-").map(Number) as [number, number, number];
      const local = prayTimes.getTimes([y, m, d], tehran, 3.5, 0, "24h");
      const times = dayTimes(date, tehran);
      expect(tehranClock(times.fajr)).toBe(local.fajr);
      expect(tehranClock(times.maghrib)).toBe(local.maghrib);
    }
  });

  it("orders fajr, sunrise, dhuhr and maghrib in one day", () => {
    const t = dayTimes(new Date("2026-03-01T00:00:00Z"), vancouver);
    expect(t.fajr < t.sunrise && t.sunrise < t.dhuhr && t.dhuhr < t.maghrib).toBe(true);
  });
});

describe("nearbyDays", () => {
  it("gives three days in a row", () => {
    const maghribs = nearbyDays(new Date("2026-03-01T12:00:00Z"), tehran).map((d) =>
      d.maghrib.getTime(),
    );
    const day = 24 * 60 * 60 * 1000;
    const gaps = maghribs.slice(1).map((t, i) => Math.round((t - (maghribs[i] ?? 0)) / day));
    expect(gaps).toEqual([1, 1]);
  });
});
