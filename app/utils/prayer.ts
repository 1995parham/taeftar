import { prayTimes } from "../lib/praytimes";

/** Latitude and longitude in degrees. */
export type Coordinates = [number, number];

/** The prayer times of one day, as absolute moments. */
export interface DayTimes {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  maghrib: Date;
}

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * The calendar date at a place, by its longitude (15 degrees for each hour).
 * This needs no time zone database, and it is the date that the prayer
 * calculation uses for that place.
 */
export function solarDate(now: Date, loc: Coordinates): Date {
  const shifted = new Date(now.getTime() + (loc[1] / 15) * HOUR);
  return new Date(Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()));
}

/**
 * The prayer times at a place on a date (midnight UTC of that calendar date),
 * by the method of the Institute of Geophysics, University of Tehran.
 * The times are absolute, so they do not depend on the time zone of the device.
 */
export function dayTimes(date: Date, loc: Coordinates): DayTimes {
  const ymd = [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()];
  const hours = prayTimes.getTimes(ymd, loc, 0, 0, "Float") as Record<string, number>;
  // Rounded to the minute, as prayer timetables publish them.
  const at = (h: number | undefined): Date =>
    new Date(Math.round((date.getTime() + (h ?? Number.NaN) * HOUR) / MINUTE) * MINUTE);
  return {
    fajr: at(hours.fajr),
    sunrise: at(hours.sunrise),
    dhuhr: at(hours.dhuhr),
    maghrib: at(hours.maghrib),
  };
}

/** The prayer times of the day before, the day of, and the day after `now` at a place. */
export function nearbyDays(now: Date, loc: Coordinates): DayTimes[] {
  const today = solarDate(now, loc);
  return [-1, 0, 1].map((d) => dayTimes(new Date(today.getTime() + d * DAY), loc));
}
