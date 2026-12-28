# Uturn Ramadan Tracker

Premium interactive Ramadan tracker + motivator for **Uturn (@uturn_gram)**.
Malayalam/English, mobile-first, PWA installable, built for 500+ participants.

## Features
- Countdown to Ramadan 1447 (expected ~18 Feb 2026, subject to moon sighting), Hijri date
- Daily motivation (verse/hadith), encouragement, streak celebrations, community Quran khatam bar
- Join with name only (WhatsApp optional, never public), participant ID, no password
- Sections: **Men** (premium standard, taraweeh/jama‘ah), **Women** (excused days no penalty,
  qada makeup counter, dua/adhkar, charity, family iftar, private by design),
  **Kids** (colourful, stars/badges, simple tasks, parent name optional)
- Daily check-in: 5 prayers, fasting, Quran pages, dhikr, taraweeh, charity — points, streaks, badges
- Leaderboards: overall + per-section, weekly / all-Ramadan, top 100 + my rank
- Teams with join codes, share progress card (canvas) to WhatsApp/Instagram
- Prayer/fasting times via Aladhan API with city selector
- PWA: manifest + icons, service worker offline shell, install banner
  (Android/Chrome prompt; iOS Safari Share → Add to Home Screen instructions)
- Demo mode: without API it runs on localStorage, clearly labelled

## Architecture
- Static site: `index.html`, `assets/style.css`, `assets/app.js`, `manifest.json`, `sw.js`, `icons/`
- Backend: Cloudflare Pages Functions in `functions/api/` (`join`, `checkin`,
  `leaderboard`, `stats`, `teams`, `admin`) + **D1** database (`schema.sql`:
  participants / checkins / teams, indexed for leaderboard queries).
  D1 comfortably handles 500+ participants and daily check-ins.
  KV is not needed; if D1 is unavailable, the site falls back to demo/localStorage mode.
- Privacy: phone stored only if given, never returned by any public API;
  leaderboard shows display name + section only. Admin export excludes phone.
- Rate limiting (30 req/min/IP, in-memory per isolate) + input validation on all writes.
  For stronger protection enable Cloudflare WAF rate-limiting rules on `/api/*`.

## Deploy — free on pages.dev (approved start)
Target: **uturnramadan.pages.dev** (or nearest available name, e.g. `uturn-ramadan.pages.dev`).

1. Create GitHub repo under **ajmalfouzanalhikami** (e.g. `uturn-ramadan`) and push this folder.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git →
   select the repo. Project name: `uturnramadan` (this becomes uturnramadan.pages.dev;
   if taken, try `uturn-ramadan` / `uturnramadan2026`).
   Build command: *(none)* · Build output directory: `/` (root).
3. Create D1 database: Workers & Pages → D1 → Create database → name `uturn-ramadan`.
   Run `schema.sql` in its console (or `wrangler d1 execute uturn-ramadan --file=schema.sql`).
4. Pages project → Settings → Functions → D1 database bindings:
   variable name **`DB`** → database `uturn-ramadan`. Redeploy.
5. Pages project → Settings → Environment variables:
   **`ADMIN_TOKEN`** = a long random secret (for `/api/admin` stats + CSV export).
6. Verify: open https://uturnramadan.pages.dev — join, check in, leaderboard updates,
   install prompt appears; `/api/stats` returns JSON.
7. Later (optional): buy a custom domain (e.g. uturnramadan.com) and add it in
   Pages → Custom domains; pages.dev URL keeps working.

Admin: `GET /api/admin` with header `x-admin-token: <ADMIN_TOKEN>`;
CSV: `/api/admin?format=csv`.

## Decisions needed from sundus
- Final pages.dev name availability (uturnramadan vs alternative)
- GitHub repo name + go-ahead to create/push
- D1 database creation approval (free tier)
- ADMIN_TOKEN value (set by sundus in Cloudflare, never in chat)
- Custom domain later, if wanted
