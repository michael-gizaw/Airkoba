# Airkoba ✈

**Study your way to cloud nine.** Airkoba is a study tool built on one idea:
board a virtual flight and lock in for the whole ride — the flight time is
your study session, no getting off until you land.

![Airkoba landing page — route search and boarding pass](docs/landing.jpg)

## How it works

1. **Pick a route** — search ~80 major commercial airports for where you are
   and where you're going (or hit *Random route*). The globe behind the page
   draws your great-circle route in amber.
2. **Get your boarding pass** — a paper ticket appears with the real
   great-circle distance, an estimated flight time (~850 km/h cruise + taxi
   buffer), your flight number, seat, gate, and the landing time in the
   destination's actual timezone.
3. **Board** — cabin chime, lights dim, wheels up.
4. **Fly** — the session page is a live seatback flight map: a projected
   world map with your plane tracking along the route in real time, flown
   path solid, remaining path dashed, and IFE stats that climb, cruise, and
   descend (time to landing, distance to go, ground speed, altitude, local
   time at destination). You land when the session ends.

![Seatback flight map mid-flight](docs/seatback.jpg)

## Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript) — deploys to Vercel as-is
- [cobe](https://github.com/shuding/cobe) — the WebGL globe and route arc
- [d3-geo](https://github.com/d3/d3-geo) + [world-atlas](https://github.com/topojson/world-atlas) — the seatback map projection
- [Fraunces](https://fonts.google.com/specimen/Fraunces) (display) and
  [Geist](https://vercel.com/font) (UI), both self-hosted

No backend, no env vars, no accounts — everything runs client-side.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Built with AI

This project was built in collaboration with **Claude** (Anthropic), as an
experiment in AI-assisted development. The design direction, code, and the
bugs along the way were worked through conversationally — from the globe
shader colors to the great-circle math to hunting down a white strip at the
bottom of the viewport. The commit history tells the story.

## License

[MIT](LICENSE) — free for anyone to use, copy, and build on.
