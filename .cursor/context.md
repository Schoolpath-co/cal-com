# Cal.diy — Context

## Architecture Decisions

| Decision | Why | Date |
|---|---|---|
| API v2 deploys as its own Vercel project | Nest already exports a serverless handler in `apps/api/v2/src/main.ts`. The web app rewrites `/api/v2` to `NEXT_PUBLIC_API_V2_URL`. | Mon Dec 21 2026 |
| Production Bull Redis TLS is skipped for `rediss://` | Upstash URLs already use TLS. Appending `?tls=true` broke those connections. | Mon Dec 21 2026 |

## What Was Tried / Learnt

- Live `https://dev.calcom.schoolpath.co/api/v2` is already on Vercel. `/slots` without `cal-api-version: 2024-09-04` 404s. Staging Fastify was still calling `/v2/slots` and got that 404.

## Current State (Mon Dec 21 2026)

- API v2 Vercel config lives in `apps/api/v2/vercel.json`. Deploy notes: `docs/ops/vercel-api-v2-v1.md`.
- School Path tour booking is implemented in admin, frontend, and Fastify, not in this Cal fork.

## Open Questions / What's Next

- [ ] Confirm Fastify `CALCOM_API_URL` is `https://dev.calcom.schoolpath.co/api/v2` after the Fastify proxy deploy.
- [ ] Seed or verify the Platform OAuth client used by admin Enable Tour Booking.
