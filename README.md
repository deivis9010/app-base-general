# App Base

A reusable, neutral base for full-stack web apps. It is an npm workspaces monorepo with a NestJS API,
a React + Vite + Bootstrap web app (bilingual, installable as a PWA) and a shared contracts package,
already wired with:

- auth (sessions, password setup and reset), users, organizations with roles, and an audit log;
- a reference layered module (`apps/api/src/core/example/`) to copy for new resources;
- CI, supply-chain checks, Dependabot and a demo deploy (Cloudflare Pages + Render + MongoDB Atlas);
- AI tooling (agents, rules and skills under `.claude/`) and the docs they follow.

Your project adds its own domain in `apps/api/src/modules/`, `apps/web/src/features/` and
`packages/contracts/src/domain/`. See [docs/status.md](docs/status.md) for the current state and
[CLAUDE.md](CLAUDE.md) for the rules agents follow.

## Start a project from this base

Follow [docs/guides/new-project-from-base.md](docs/guides/new-project-from-base.md).

> **Clone, do not use GitHub's "Use this template" button** if you want to merge future fixes of the
> base into your project. A repository created from a template has no shared history with the base,
> so `git merge` cannot bring later updates.

## Requirements

- Node.js 24 (see `.nvmrc`) and npm 11+
- Docker (for the local MongoDB)

## Getting started

```bash
npm ci
docker compose up -d   # local MongoDB replica set on localhost:27019
npm run lint
npm run typecheck
```

## Running the apps

```bash
npm run dev -w @app/api   # API on localhost:3000 (needs apps/api/.env, see .env.example)
npm run dev -w @app/web   # web on http://localhost:5173
```

The web dev server proxies `/api` to the API on `localhost:3000`, so start both to call the API.
The first super admin comes from `npm run seed -w @app/api` (after `build`); see
[admin commands](docs/guides/admin-commands.md).

The web needs no `.env`: `VITE_API_BASE_URL` defaults to `/api` (see `apps/web/.env.example`).

## Scripts

| Script                 | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm run lint`         | ESLint over the whole repository             |
| `npm run lint:fix`     | ESLint with automatic fixes                  |
| `npm run format`       | Prettier write                               |
| `npm run format:check` | Prettier check (used in CI)                  |
| `npm run typecheck`    | Type check every workspace                   |
| `npm run check`        | Lint, typecheck and format check in sequence |
| `npm test`             | Tests in every workspace                     |
| `npm run build`        | Build every workspace                        |

## Structure

```
apps/        api (NestJS) and web (React + Vite + Bootstrap)
packages/    shared code: contracts (types shared by api and web)
```

Generic code lives in `core/` and `common/` folders and never imports domain code
(`modules/`, `features/`, `packages/contracts/src/domain`). ESLint enforces this boundary.

## Conventions

- Code, comments, names, commits and docs in English. The UI is bilingual (es/en).
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

## License

[MIT](LICENSE).
