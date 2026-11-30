import { breakdown, nextEvent, type Part } from "~/utils/countdown";
import { duaOfDay } from "~/utils/duas";
import { nearbyDays } from "~/utils/prayer";
import { ramadanDay } from "~/utils/ramadan";

const unitLabels: Record<Part["unit"], string> = {
  hour: "ساعت",
  minute: "دقیقه",
  second: "ثانیه",
};

const eventLabels = { suhoor: "سحر", iftar: "افطار" } as const;

const clock = new Intl.DateTimeFormat("fa-IR", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** A countdown to the next suhoor or iftar of the current city, updated each second. */
export function useCountdown() {
  const { city } = useLocation();
  const now = ref(new Date());
  const useHours = useState("useHours", () => true);

  let timer: ReturnType<typeof setInterval> | undefined;
  onMounted(() => {
    timer = setInterval(() => {
      now.value = new Date();
    }, 1000);
  });
  onBeforeUnmount(() => clearInterval(timer));

  const next = computed(() => nextEvent(now.value, city.value.loc));

  const parts = computed(() =>
    breakdown(next.value.at.getTime() - now.value.getTime(), useHours.value).map((p) => ({
      value: p.value,
      label: unitLabels[p.unit],
    })),
  );

  const target = computed(() => eventLabels[next.value.kind]);

  /** The next fajr and maghrib, in the clock of the device. */
  const upcoming = computed(() => {
    const after = (pick: (d: ReturnType<typeof nearbyDays>[number]) => Date) =>
      nearbyDays(now.value, city.value.loc)
        .map(pick)
        .find((t) => t.getTime() > now.value.getTime());
    const format = (t: Date | undefined) => (t ? clock.format(t) : "—");
    return {
      fajr: format(after((d) => d.fajr)),
      maghrib: format(after((d) => d.maghrib)),
    };
  });

  const dua = computed(() => {
    const day = ramadanDay(now.value);
    return day === undefined ? undefined : duaOfDay(day);
  });

  function toggleHours(): void {
    useHours.value = !useHours.value;
  }

  return { parts, target, upcoming, dua, toggleHours };
}
