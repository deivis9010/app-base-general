# 0011 — Deploy the demo on free tiers behind a same-origin edge proxy

- Status: accepted
- Date: 2026-12-14

## Context

Milestone H7 puts the generic base on a public URL, with no budget: free tiers only, and no custom
domain yet. The pieces are a static React build, a NestJS API and a MongoDB replica set.

- The session uses a refresh token in a `__Secure-refresh_token` cookie (`SameSite=Lax`, `Path=/api/auth`,
  [ADR 0010](0010-authentication-and-organizations.md)). Free hosts give the web and the API
  different registrable domains (`*.pages.dev`, `*.onrender.com`). A cookie set by the API's domain would be
  a third-party cookie for the web, and browsers block those more and more.
- The auth rate limit counts by client IP. Behind a proxy every request comes from the proxy's
  addresses unless the real IP is passed on, and a header with that IP can be forged by any caller
  who reaches the API directly.
- In production a Mongoose `autoIndex` build that fails (for example a unique index over duplicated
  data) only emits an event, and the API keeps serving without the rule. Syncing at startup would drop
  indexes that the old instance still uses during a deploy.
- Render's free plan has no shell, no one-off jobs and no static outbound IP; free services sleep
  after 15 minutes without traffic.
- The repository is public and the base is meant to be reused, so the deploy must be reproducible from
  files in the repository, with no secret in them.

## Decision

- **Web on Cloudflare Pages, API on Render (free, `virginia`), database on MongoDB Atlas M0 (AWS
  `us-east-1`).** Previews on Pages are disabled.
- **A Pages Function proxies `/api/*` to the API** (`apps/web/functions/api/[[path]].ts`,
  `apps/web/edge/api-proxy.ts`). For the browser the API shares the web's origin, so the refresh cookie
  is first-party and no CORS preflight is involved. The web keeps a relative `/api`, as with the Vite
  proxy in development.
- **The edge client IP counts only with a shared secret.** The Function sends `CF-Connecting-IP` as
  `x-edge-client-ip` plus `x-edge-proxy-secret`. The API's throttle tracker (`createThrottleTracker`)
  uses that IP only when the secret matches `EDGE_PROXY_SECRET`, compared in constant time. Otherwise it
  uses `req.ip`, with exactly one trusted hop (Render's load balancer). The secret is optional for the
  schema, at least 32 characters, and its absence logs a warning at startup in production. The IP
  header is redacted in logs.
- **The API is described in `render.yaml`** (a Blueprint). Secrets are `sync: false` (`MONGODB_URI`,
  `CORS_ORIGINS`, `EDGE_PROXY_SECRET`) or `generateValue` (`JWT_ACCESS_SECRET`). Render deploys a
  commit of `main` only after its checks pass.
- **No automatic indexes in production.** `autoIndex` is off when `NODE_ENV=production`. The
  `sync-indexes` command shows the difference by default and syncs it only with `--apply`. Like
  `seed`, in production it needs `--allow-production` and `CLI_ALLOW_PRODUCTION=true`. Both commands
  run from the owner's machine, with secrets only in shell variables, and never from the platform.
- **Accepted for the demo:** the cold start of a sleeping free service, the API also reachable
  directly at `*.onrender.com` (every route has its own access checks), Atlas open to `0.0.0.0/0`
  (strong generated password and TLS), the per-IP rate limit in memory for one instance, and
  `X-Robots-Tag: noindex` so the demo is not indexed.

## Alternatives considered

- **Web calls the API cross-site, with CORS and a `SameSite=None` cookie:** the cookie is third-party
  for the web and gets blocked by browsers that block those; a preflight on every write.
- **A custom domain with `api.` and `app.` subdomains:** same site, so the cookie would work without a
  proxy, but it costs a domain now. It stays possible later: the proxy keeps working with a custom
  domain added to Pages.
- **Cloudflare Workers instead of Pages:** this is what the dashboard now offers by default. Pages
  gives Functions, `_headers` and Git builds with less configuration for a static site plus one route.
- **Trust `X-Forwarded-For` fully (`trust proxy = true`):** the client could pick its own IP and dodge
  the rate limit ([ADR 0006](0006-api-foundation.md)).
- **`autoIndex` on, or `syncIndexes()` at startup:** a failed unique index would go unnoticed, and a
  startup sync would drop indexes that the previous instance still uses during a rolling deploy.
- **Seed from a Render shell or with the production key in Render's variables:** not available on the
  free plan, and a key left on the platform weakens the double-key guard.
- **A manual Render Web Service:** works, but its settings live only in the dashboard and are lost if
  the service is deleted.
- **A paid plan with no sleep, or another host:** not needed for a demo; the move is cheap because the
  only Render-specific file is `render.yaml`.

## Consequences

- Sign in, reload and sign out work on the public URL (checked on 2026-12-14), and the API needs no
  CORS for the web.
- Two places hold `EDGE_PROXY_SECRET`. If Render and Pages disagree, all web users share one
  rate-limit bucket. Rotation needs both sides in a short window ([deploy guide](../guides/deploy.md)).
- Every deploy that changes an index needs a manual `sync-indexes` run from a checkout of the deployed
  commit. Forgetting it leaves a new unique rule out of force.
- The `MONGODB_URI` must include the database name. Without it the driver uses `test`, the health
  check still says `up`, and the commands fail with `not authorized`. A guard in the commands is
  pending ([status](../status.md)).
- The web may deploy a few minutes before the API (Pages does not wait for checks). API changes stay
  backward compatible with the previous web for one deploy.
- A second API instance would need a shared store for the rate limit.
- How to deploy, verify, rotate and roll back: [deploy guide](../guides/deploy.md).
