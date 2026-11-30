import { type Coordinates, nearbyDays } from "./prayer";

/** The moment the countdown runs to: the end of suhoor (fajr) or iftar (maghrib). */
export interface NextEvent {
  kind: "suhoor" | "iftar";
  at: Date;
}

/** The first fajr or maghrib after `now` at a place. */
export function nextEvent(now: Date, loc: Coordinates): NextEvent {
  const events: NextEvent[] = nearbyDays(now, loc).flatMap((day) => [
    { kind: "suhoor" as const, at: day.fajr },
    { kind: "iftar" as const, at: day.maghrib },
  ]);
  const next = events
    .filter((e) => !Number.isNaN(e.at.getTime()) && e.at.getTime() > now.getTime())
    .sort((a, b) => a.at.getTime() - b.at.getTime())[0];
  if (!next) {
    throw new Error("no fajr or maghrib in the next two days at this place");
  }
  return next;
}

/** A number with its unit, as the counter shows it. */
export interface Part {
  value: number;
  unit: "hour" | "minute" | "second";
}

/**
 * Splits the time until an event into parts. With `useHours` off, the minutes
 * are not folded into hours. Hours appear only when there is at least one.
 */
export function breakdown(ms: number, useHours: boolean): Part[] {
  const total = Math.max(0, Math.round(ms / 1000));
  const seconds = total % 60;
  const allMinutes = Math.floor(total / 60);
  const hours = useHours ? Math.floor(allMinutes / 60) : 0;
  const minutes = useHours ? allMinutes % 60 : allMinutes;
  const parts: Part[] = [];
  if (hours > 0) {
    parts.push({ value: hours, unit: "hour" });
  }
  parts.push({ value: minutes, unit: "minute" }, { value: seconds, unit: "second" });
  return parts;
}
