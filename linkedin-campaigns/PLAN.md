# LeadPull — Implementation Plan (locked)

A small multi-user web app that turns LinkedIn Sales Navigator search URLs into
stored, enriched lead lists via the [Vayne.io](https://www.vayne.io/en/api-documentation)
API — replacing manual Sales Navigator exports with one shared platform.

## Product spec

- **Auth**: email/password login, forgot-password reset, email OTP login, magic
  link login. Invite-only: existing users add new users by email. No open signup.
- **Searches**: paste a Sales Navigator search URL + a name → the app creates a
  Vayne scraping order → search appears in history as `fetching` → when Vayne
  finishes, results are pulled, stored in our DB, and the search flips to
  `complete` (or `failed` with an error message).
- **Results**: per-search detail page shows live status while fetching, then the
  enriched lead table (name, title, company, location, LinkedIn URL, email,
  phone) with CSV download — mimicking Vayne's export from our own data.

## Stack (final)

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript, Tailwind) |
| Auth | Better Auth — email/password, password reset, email OTP, magic link, admin/invite plugins |
| Transactional email | Resend (free tier) |
| Database | Postgres + Drizzle ORM |
| Background work | `node-cron` inside the long-running Next.js server |
| Lead source | Vayne.io API (Bearer token, server-side only) behind a one-file adapter |
| Packaging | Docker Compose (app + Postgres) |
| Hosting | Coolify on a $24/mo DigitalOcean droplet (2 vCPU / 4 GB + 2 GB swapfile); multi-app platform for future projects |
| CI (later) | GitHub Actions build → GHCR image → Coolify deploy webhook (workflow included, dormant) |
| Demo hosting (phase 1) | GitHub Pages via static export (`output: 'export'`) |

Decisions made along the way: Supabase ruled out only by the free-plan 2-project
limit (Pro would also work); Convex+Clerk was the managed runner-up; Vercel/
Netlify skipped in favor of owning the droplet; existing Supabase projects stay
where they are — nothing is migrated.

## Architecture

```
Browser ── reads/writes ──> Next.js server ──> Postgres
                               │  ▲
                 create order  │  │ webhook: order complete
                               ▼  │
                             Vayne.io API ──> export endpoint (enriched leads)

node-cron (every 60s): reconcile any search stuck in `fetching`
(covers missed webhooks / downtime; the browser only ever reads our DB)
```

- `POST /api/searches` → insert `pending` → Vayne create-order → store
  `vayne_order_id`, set `fetching`.
- `POST /api/webhooks/vayne` → verify shared secret → fetch export → bulk-insert
  leads → set `complete` / `failed`.
- UI polls our own API every 30–60s while a search is `fetching` (already built
  into the demo pages).
- `lib/vayne.ts` is the only file that knows Vayne's API shape; the API key
  lives server-side only.

## Data model

- `searches`: id, name, sales_nav_url, vayne_order_id, status
  (`pending|fetching|complete|failed`), result_count, error, created_by,
  created_at, completed_at
- `leads`: id, search_id, full_name, title, company, location, linkedin_url,
  email, phone, raw (jsonb)
- users/sessions/invites: owned by Better Auth's schema

## Phases

1. **Frontend demo (this commit)** — all pages with a mock data layer
   (`src/lib/data.ts`, localStorage-backed) and mock auth (`src/lib/auth.ts`),
   statically exported to GitHub Pages for walkthrough feedback.
2. **Backend** — Postgres + Drizzle schema, Better Auth wiring (+ Resend
   emails), replace `lib/data.ts` internals with API calls, real invites.
3. **Vayne integration** — adapter, create-order flow, webhook endpoint,
   node-cron reconciliation, CSV export from stored leads.
4. **Deploy** — Dockerfile + compose, droplet + Coolify setup (Postgres backups
   to S3-compatible storage, dashboard IP-allowlisted), domain + TLS via
   Coolify's proxy. Optionally flip on the GHCR build workflow.

## Notes / risks

- Scraping Sales Navigator is against LinkedIn's ToS; Vayne positions itself as
  doing it safely, but the LinkedIn-account risk sits with the seat owner.
- Vayne API field names in the adapter must be confirmed against their OpenAPI
  docs when the API key is in hand (their site is not reachable from this dev
  environment).
- GitHub Pages demo is static: auth and data are mocked in-browser
  (localStorage), by design.
