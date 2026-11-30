/**
 * The day of Ramadan (1 to 30) on `now`, or undefined outside Ramadan.
 * It uses the Umm al-Qura calendar of the browser. Iran starts the month by
 * moon sighting, so the day can differ by one at the start and the end.
 */
export function ramadanDay(now: Date): number | undefined {
  const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "numeric",
  }).formatToParts(now);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  return month === 9 && day >= 1 && day <= 30 ? day : undefined;
}
