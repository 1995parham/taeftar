<h1 align="center"> 🌴 Ta Eftar </h1>

<h6 align="center">How long is remaining until <a href="https://en.wikipedia.org/wiki/Iftar">"Iftar"</a></h6>

## Introduction

Ta Eftar shows how long is remaining until Iftar, and after Iftar how long is remaining until the end of Suhoor. Muslims fast during Ramadan from Fajr until Maghrib, and this page counts down to the next of the two. During Ramadan it also shows the supplication of the day. The Fandogh team created the project, and this fork keeps it running on [GitHub Pages](https://1995parham.me/taeftar/).

The page finds your city from your IP address, and from your GPS when you allow it. Click the city name to search for another city; the ⌖ button returns to your own location. Click the counter to switch between hours and minutes only.

## How it works

- The prayer times come from [PrayTimes.js](http://praytimes.org) with the method of the Institute of Geophysics, University of Tehran, rounded to the minute.
- The times are computed in UTC for the calendar date of the city, which is derived from its longitude. The countdown is therefore correct for any city from any device, and it moves to the next day after midnight.
- The header shows the next Fajr and Maghrib in the clock of your device.
- The Ramadan day comes from the Umm al-Qura calendar of the browser. Iran starts the month by moon sighting, so the day can differ by one at the start and the end of the month.
- Places come from [ipwho.is](https://ipwho.is) and [Nominatim](https://nominatim.openstreetmap.org). The last city stays in the browser's local storage.

## Up and Running

You need Node.js:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000/taeftar/`.

| Command             | What it does                                                   |
| ------------------- | -------------------------------------------------------------- |
| `npm run lint`      | Biome lint and format check                                    |
| `npm run typecheck` | `vue-tsc` through Nuxt                                         |
| `npm test`          | Vitest for the prayer times, the countdown and the Ramadan day |
| `npm run generate`  | The static site in `.output/public`                            |

CI runs the same checks on every pull request and deploys `main` to GitHub Pages.
