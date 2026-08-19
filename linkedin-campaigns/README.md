# LeadPull (demo phase)

Turn LinkedIn Sales Navigator searches into enriched lead lists — no manual
exports. This is **phase 1: a frontend-only demo** with mocked auth and data,
built for walkthrough feedback. See [PLAN.md](./PLAN.md) for the full
implementation plan and stack decisions.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — sign in with any email/password (demo mode), or
try the magic-link / OTP / forgot-password flows.

## What to try in the walkthrough

1. Sign in via any of the three tabs on the login page.
2. Dashboard shows seeded search history (complete + failed examples).
3. "New search" → paste any URL starting with
   `https://www.linkedin.com/sales/` → watch it sit in **Fetching…** for ~20s,
   then flip to **Complete** with generated leads (this mimics the real Vayne
   webhook + polling flow).
4. Open a completed search → lead table → **Download CSV** (works for real).
5. Users page → invite a teammate. Profile page → change password, reset demo
   data.

## Demo-mode notes

- All data lives in your browser's localStorage (`demo_*` keys) — nothing is
  sent anywhere. "Reset demo data" on the Profile page restores the seed state.
- `src/lib/data.ts` and `src/lib/auth.ts` are the swap points: in phase 2 their
  internals become API calls (Better Auth + Postgres) and every page stays
  unchanged.

## Deploy (GitHub Pages)

`.github/workflows/deploy-demo.yml` builds the static export and publishes it.
One-time repo setup: **Settings → Pages → Source: GitHub Actions**. The build
sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>` so assets resolve under the project
page URL.
