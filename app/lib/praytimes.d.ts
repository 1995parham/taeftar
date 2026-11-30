/** Types for the vendored PrayTimes.js 2.3 (praytimes.org). */
interface PrayTimesCalculator {
  setMethod(method: string): void;
  getTimes(
    date: Date | [number, number, number] | number[],
    coordinates: [number, number] | [number, number, number],
    timezone?: number | "auto",
    dst?: number | "auto",
    format?: "24h" | "12h" | "12hNS" | "Float",
  ): Record<string, string | number>;
}

export const prayTimes: PrayTimesCalculator;
