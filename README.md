# Airkoba

A study web app. This is the marketing landing page — a slowly rotating globe
whose warm markers stand in for students who are "locked in" right now, with a
single **Let's lock in** call to action that leads into the app.

## Stack

- **Next.js** (App Router, TypeScript) — deploys to **Vercel** as-is.
- **[cobe](https://github.com/shuding/cobe)** for the WebGL globe.
- **Fraunces** (display) + **Geist** Sans/Mono (UI) via `next/font`.
- **Supabase** is the intended backend — not wired up yet. See
  [.env.local.example](.env.local.example) for the env vars it will need.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Routes

| Path       | What it is                                                    |
| ---------- | ------------------------------------------------------------- |
| `/`        | Landing page — globe background + "Let's lock in".            |
| `/lock-in` | Where the CTA leads. Intentionally blank; the focus space TK. |

## Notes

- The globe rotates ambiently and honors `prefers-reduced-motion` (holds still).
- The "locked in now" counter is a placeholder that drifts gently; swap it for a
  real count of active Supabase sessions when the backend lands.
