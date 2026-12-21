# Cal.diy API v2 on Vercel

School Path tour booking needs API v2 for managed-user provisioning, slot lookup, and bookings. The Next.js app in `apps/web` is a separate Vercel project.

## Projects

| Project | Root directory | Public URL |
|---|---|---|
| Cal web | `apps/web` | `https://dev.calcom.schoolpath.co` (or the production Cal host) |
| Cal API v2 | `apps/api/v2` | Direct Vercel URL, rewritten from the web host at `/api/v2` |

On the **web** project set `NEXT_PUBLIC_API_V2_URL` to the API origin **including** `/api/v2`, then rebuild. Example: `https://<api-v2-project>.vercel.app/api/v2`.

Do not set that value to the web host's own `/api/v2` path. The rewrite would loop.

## API v2 environment

- `DATABASE_URL`, `DATABASE_READ_URL`, `DATABASE_WRITE_URL` — same Cal Postgres as the web app
- `NEXTAUTH_SECRET`, `CALENDSO_ENCRYPTION_KEY` — same values as the web app
- `REDIS_URL` — Upstash or another Redis reachable from Vercel. `rediss://` URLs are used as-is
- `JWT_SECRET`
- `WEB_APP_URL` — Cal web origin
- `REWRITE_API_V2_PREFIX=1`
- `NODE_ENV=production`
- `STRIPE_API_KEY`, `STRIPE_WEBHOOK_SECRET` — real keys, or any non-empty placeholder if billing is unused

## Platform OAuth client

Admin **Enable Tour Booking** needs a `PlatformOAuthClient` row in the Cal database. Put that client's id and secret in Fastify as `CAL_CLIENT_ID` and `CAL_SECRET_KEY`. Fastify `CALCOM_API_URL` must be the public API v2 base, for example `https://dev.calcom.schoolpath.co/api/v2`.

## Smoke check

`GET /api/v2/slots?eventTypeId=<id>&start=YYYY-MM-DD&end=YYYY-MM-DD` with header `cal-api-version: 2024-09-04` should return JSON.
