import { describe, expect, it } from "vitest";
import { duaOfDay } from "../app/utils/duas";
import { ramadanDay } from "../app/utils/ramadan";

describe("ramadanDay", () => {
  it("is 1 on the first day of Ramadan 1447", () => {
    expect(ramadanDay(new Date("2026-02-18T12:00:00Z"))).toBe(1);
  });

  it("is 30 on its last day", () => {
    expect(ramadanDay(new Date("2026-03-19T12:00:00Z"))).toBe(30);
  });

  it("is undefined after Ramadan", () => {
    expect(ramadanDay(new Date("2026-03-20T12:00:00Z"))).toBeUndefined();
  });
});

describe("duaOfDay", () => {
  it("has a dua for each of the 30 days", () => {
    for (let d = 1; d <= 30; d++) {
      expect(duaOfDay(d)?.arabic).toBeTruthy();
    }
    expect(duaOfDay(31)).toBeUndefined();
  });
});
