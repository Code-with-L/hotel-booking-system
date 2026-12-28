# The Stillhouse

**The Stillhouse** is a 28-room boutique hotel above the Great Rift Valley in Naivasha, Kenya. This repository is the property's direct-booking platform: public website, live availability and reservations, guest accounts, and an operations dashboard for the front desk and management.

**Live site:** https://hotel-booking-system-jet-gamma.vercel.app/

## The property

Twenty-eight rooms across five types. Sleeping capacity is derived from the beds in every room (`king / queen / double = 2`, `single = 1`); availability is checked per room type.

| Room type | Beds | Sleeps | Units | Rate from / night |
|---|---|---:|---:|---:|
| The Garden Room | 1 king | 2 | 12 | KSh 28,000 |
| The Garden Twin | 2 queens | 4 | 2 | KSh 34,000 |
| The Valley Suite | 1 king | 2 | 7 | KSh 42,000 |
| The Valley Cottage | 3 doubles | 6 | 2 | KSh 48,000 |
| The Signature Retreat | 1 king | 2 | 5 | KSh 65,000 |

Rates vary by season and rate plan (Flexible, Advance purchase). Totals are itemised in KES: room subtotal, 10% service charge, 2% tourism levy and 16% VAT. Stays of up to 14 nights and up to 4 rooms per booking can be made online. Guest enquiries and assistance go through WhatsApp on **+254 708 097 490**.

## Stack

- **Web:** React 19 + Vite 6, plain JavaScript ES modules, self-hosted fonts and photographs. Static routes are prerendered at build time.
- **API:** Node.js + Express, `/api/v1`, Prisma + PostgreSQL 16 (Neon in production; Vercel functions in `fra1`).
- **Shared:** `packages/shared` — constants and Zod schemas used by both apps.
- **Tests:** Vitest (API + inventory), Playwright (e2e).

## Run locally

Prerequisites: Node ≥ 20 and Docker Desktop (for local PostgreSQL).

```bash
cp .env.example .env               # local development values; .env is never committed
docker compose up -d db db_test
npm install
npx prisma migrate deploy
npm run db:seed                    # catalogue + local development accounts and diary
npm run dev:api                    # http://localhost:4000/api/v1
npm run dev:web                    # http://localhost:5173 (proxies /api)
```

Verify:

```bash
npm test --workspace=@stillhouse/api
npx playwright test
npm run build --workspace=@stillhouse/web
```

Local seed credentials are defined in `prisma/seed.js` for development only. Production staff accounts are created from `SEED_*` environment variables; see `.env.example` and `docs/OPERATIONS.md`.

## What the platform does

- **Public site:** rooms, dining, experiences, story, legal pages — static HTML served immediately, enhanced on the client.
- **Direct booking:** availability auto-checks as dates and party change, with per-room capacity verdicts and suggestions; exact tax-inclusive totals; 14-night maximum; Kenya-first guest validation (National ID, +254 phone); review, 15-minute hold, M-Pesa hand-off or front-desk settlement.
- **Guest accounts:** sign-in, reservations, profile.
- **Operations dashboard:** dashboard, rooms, reservations, guests, rates, reports, financials, settings, role-based access (receptionist / manager / admin) and a full audit log.
- **Money:** integer minor units (`currency: "KES"`). See `docs/TAX_AND_CHARGES.md`.

## Integration status

Honest operational state — the platform never fabricates a successful payment or a sent email:

| Integration | State |
|---|---|
| M-Pesa Daraja | Sandbox wiring; live Daraja credentials not configured. Unconfigured payment initiation returns `503 MPESA_NOT_CONFIGURED`. |
| SMTP / transactional email | Not configured; messages are recorded as `skipped` in `email_outbox`. Guest contact is WhatsApp. |
| Google OAuth | Wired and dormant until OAuth credentials are provided. |
| eTIMS (KRA) | Disabled pending registration and sandbox certification. |
| Background sweeper / monitoring | Not hosted in production; `/api/v1/ready` reports `jobs: stale` by design. |

See `docs/FINAL_PRODUCTION_COMMISSIONING_REPORT.md` for the owner gate list.

## Repository layout

```
apps/web        # React + Vite frontend (public site + guest/staff UIs)
apps/api        # Express API (/api/v1)
packages/shared # shared constants + zod schemas
prisma/         # schema, migrations, catalogue seed
tests/          # Playwright e2e
docs/           # architecture, operations and commissioning documentation
```

## Ground rules

- ES modules everywhere; API base path `/api/v1`.
- Money is stored as integer minor units with explicit `currency: "KES"`.
- Bed lists are the only source of room capacity; never hand-type capacity.
- No fake payment confirmations, no fake email sends, no secrets committed. `.env` is gitignored; `.env.example` documents the key names.

## Documentation

| Doc | Purpose |
|---|---|
| `docs/PROJECT_BRIEF.md` | Scope, brand, room inventory |
| `docs/ARCHITECTURE.md` | Workspaces, component boundaries, API shape |
| `docs/DESIGN_SYSTEM.md` | Tokens, typography, components, motion |
| `docs/FRONTEND_MAP.md` | Route map |
| `docs/DATABASE_DESIGN.md` | Schema and allocation-ledger overlap prevention |
| `docs/BOOKING_WORKFLOW.md` | Quotes, holds, state machine, settlement |
| `docs/API_CONTRACTS.md` | `/api/v1` contract |
| `docs/DEPLOYMENT.md` | Production architecture, release and rollback |
| `docs/OPERATIONS.md` | Front-desk and management runbook |
| `docs/DECISIONS.md` | Decision log |
| `docs/TAX_AND_CHARGES.md` | KES tax and charge policy |
