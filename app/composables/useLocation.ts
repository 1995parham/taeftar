import type { Coordinates } from "~/utils/prayer";

export interface City {
  name: string;
  loc: Coordinates;
}

/** Where the current city came from, from the least to the most exact. */
export type LocationSource = "default" | "saved" | "ip" | "gps" | "search";

export const sourceLabels: Record<LocationSource, string> = {
  default: "پیش‌فرض",
  saved: "ذخیره شده",
  ip: "آی‌پی",
  gps: "جی‌پی‌اس",
  search: "جستجو",
};

const tehran: City = { name: "تهران", loc: [35.715298, 51.404343] };
const storageKey = "taeftar:location";

interface Saved {
  city: City;
  source: LocationSource;
}

function load(): Saved | undefined {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as Saved) : undefined;
  } catch {
    return undefined;
  }
}

function save(value: Saved): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // Private mode or storage that is full: the city is only lost on reload.
  }
}

async function fetchJson<T>(url: string): Promise<T | undefined> {
  try {
    const res = await fetch(url);
    return res.ok ? ((await res.json()) as T) : undefined;
  } catch {
    return undefined;
  }
}

async function placeName(loc: Coordinates): Promise<string | undefined> {
  const data = await fetchJson<{ address?: Record<string, string> }>(
    `https://nominatim.openstreetmap.org/reverse?lat=${loc[0]}&lon=${loc[1]}&format=json&accept-language=fa`,
  );
  const a = data?.address;
  return a?.city ?? a?.town ?? a?.village ?? a?.state;
}

async function ipLocation(): Promise<Coordinates | undefined> {
  const data = await fetchJson<{ success?: boolean; latitude?: number; longitude?: number }>(
    "https://ipwho.is/",
  );
  return data?.success && data.latitude !== undefined && data.longitude !== undefined
    ? [data.latitude, data.longitude]
    : undefined;
}

function gpsLocation(): Promise<Coordinates | undefined> {
  return new Promise((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve(undefined);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => resolve([p.coords.latitude, p.coords.longitude]),
      () => resolve(undefined),
      { timeout: 15000, maximumAge: 60 * 60 * 1000 },
    );
  });
}

/** The city that the countdown is for, shared by the layout and the page. */
export function useLocation() {
  const city = useState<City>("city", () => ({ ...tehran }));
  const source = useState<LocationSource>("source", () => "default");

  function set(next: City, from: LocationSource): void {
    city.value = next;
    source.value = from;
    save({ city: next, source: from });
  }

  async function locate(loc: Coordinates, from: LocationSource): Promise<void> {
    set({ name: city.value.name, loc }, from);
    const name = await placeName(loc);
    if (name && source.value === from) {
      set({ name, loc }, from);
    }
  }

  /** Finds the city from the IP address, then from the GPS when the person allows it. */
  async function detect(): Promise<void> {
    const ip = await ipLocation();
    if (ip && source.value !== "gps" && source.value !== "search") {
      await locate(ip, "ip");
    }
    const gps = await gpsLocation();
    if (gps && source.value !== "search") {
      await locate(gps, "gps");
    }
  }

  /** Shows the saved city at once. A city that the person searched for stays until they ask for their location. */
  async function start(): Promise<void> {
    const saved = load();
    if (saved) {
      city.value = saved.city;
      source.value = saved.source === "search" ? "search" : "saved";
    }
    if (source.value !== "search") {
      await detect();
    }
  }

  /** Leaves a searched city and finds the person's own location again. */
  async function useMyLocation(): Promise<void> {
    source.value = "saved";
    await detect();
  }

  /** Looks up a city by name. Returns false when nothing matches. */
  async function search(query: string): Promise<boolean> {
    const results = await fetchJson<{ display_name: string; lat: string; lon: string }[]>(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1&accept-language=fa`,
    );
    const hit = results?.[0];
    if (!hit) {
      return false;
    }
    set(
      {
        name: hit.display_name.split(",")[0]?.trim() || query,
        loc: [Number.parseFloat(hit.lat), Number.parseFloat(hit.lon)],
      },
      "search",
    );
    return true;
  }

  return { city, source, start, search, useMyLocation };
}
