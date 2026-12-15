# Status

Updated: 2026-12-14. Phase: **template** (base v1.0.0). Next: start a project from this base.

The orchestrator (`/iterate`) updates this file when an iteration closes. A project started from this
base resets this file to its own phase.

## Done

- **Base v1 (H0–H7)** (2026-12-14): npm workspaces monorepo with strict TypeScript, ESLint (no `any`,
  generic/domain boundary), Prettier and commit hooks; AI tooling and project memory (`CLAUDE.md`,
  docs, ADRs 0001–0011, agents, skills, rules); the NestJS API base (validated config, coded errors,
  structured logs, HTTP security, MongoDB, health, reference `example` module); the React + Vite +
  Bootstrap web base (typed i18n es/en, layouts, accessibility, PWA manifest); the shared contracts
  package (`./core` and `./domain` entry points); CI, CodeQL, security checks, Dependabot and the
  `main` ruleset; auth, users, organizations with app-registered roles and the audit log; and the demo
  deploy on Cloudflare Pages, Render and MongoDB Atlas ([deploy guide](guides/deploy.md)). The domain
  side holds only placeholders and example roles (`admin`, `member`).

## In progress

- Nothing.

## Pending (deferred on purpose)

- **Field encryption (AES-256-GCM + HMAC fingerprint) is NOT done.** Deferred to the first module
  that stores sensitive personal data (such as national IDs). It must exist before any such field is
  persisted.
- The web has texts for the password constraints (`minLength`, `maxLength`, `differsFromEmail`,
  `differsFromCurrent`). The membership `role` check (`isOrganizationRole` on `role`) still
  needs its text, with the first web form that creates memberships.
- The per-IP auth rate limit is in memory, for one instance (the account lockout is stored in
  MongoDB). A second API instance needs a shared store.
- `sync-indexes` and `seed` accept a `MONGODB_URI` without a database name and then work on `test`;
  in production they could refuse it.
- Rotating `JWT_ACCESS_SECRET` does not sign anyone out (refresh tokens are not signed with it), and
  there is no command to end every session at once.
- `GET /api/me` returns memberships with the organization id only; the web will need the organization
  names to show them.
- Audit log read endpoint and screen: entries are written and indexed by organization, but
  nothing reads them yet.
- A super admin passes every organization policy, even for an organization id that does not exist:
  domain services must check that the organization exists before writing under it
  ([ADR 0010](decisions/0010-authentication-and-organizations.md)).
- `PasswordHasher.needsRehash` exists but the login does not call it yet; wire it before changing the
  argon2id parameters.
- Accepted: a password reset by link while another account's session is open in the browser signs out
  every tab.
- Deferred on purpose: emails (invitations and resets by email), breached password checks
  (HIBP), MFA, and a list of active sessions.
- Domain error codes: `AppError` is generic and cannot import `contracts/domain`, so how a domain
  module throws its own codes is an open question (for example a code registry interface in core that
  the domain augments). To decide with the first domain module ([ADR 0008](decisions/0008-contracts-package.md)).
- The web translates validation constraint keys (`details.fields[].constraints`) only for the password
  fields; other forms will need texts for theirs.
- `npm audit` was clean on 2026-12-05 (0 vulnerabilities, from 20 in dev tooling). `npm audit fix` moved
  `cross-spawn` to 7.1.2 (critical). Root `overrides` pin `glob` 14.0.7 and `minimatch` 11.0.10 (moderate),
  because Jest 30.5.2, `test-exclude` 7 and `@nestjs/cli` 12.0.15, the latest releases, still ask for older
  majors. Remove the overrides once those packages depend on the patched versions (Dependabot does not
  edit them; see the [CI guide](guides/ci-and-branch-protection.md)).
- Dependabot ignores major updates of `typescript` (TypeScript 7 breaks the `typescript-eslint` peer
  range, PR #10) and of `@types/node` (pinned to the runtime major, Node 24). Revisit when
  `typescript-eslint` supports TypeScript 7 or when `engines` moves to a new Node major
  (`.github/dependabot.yml`).
- Dependabot runs npm with its own Node version and `.npmrc` has `engine-strict=true`, so its npm
  updates may fail if that version is outside `engines` (Node `>=24 <25`). Watch the first Dependabot
  pull requests.
- Manual checks of the web not done yet: install on Android (maskable icon and splash), screen readers
  (NVDA, TalkBack, VoiceOver), and safe area and zoom on a real phone.

## Next

Start a project from this base: [docs/guides/new-project-from-base.md](guides/new-project-from-base.md).
