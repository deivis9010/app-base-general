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

**Where it comes from.** The base was built as the first stage (milestones H0 to H7) of a real project
and then extracted with its domain removed. That is why every choice is already recorded: the
[ADRs](docs/decisions/) explain why each piece is the way it is, and the milestone names (H2, H6...)
that appear in them refer to that build-up.

## Start a project from this base

Follow [docs/guides/new-project-from-base.md](docs/guides/new-project-from-base.md).

> **Clone, do not use GitHub's "Use this template" button** if you want to merge future fixes of the
> base into your project. A repository created from a template has no shared history with the base,
> so `git merge` cannot bring later updates.

## Versions

The base is versioned with [Semantic Versioning](https://semver.org/) tags on `main`; what changed in
each one is in the [CHANGELOG](CHANGELOG.md).

| Tag           | Meaning                                                                                                                             |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `vX.Y.Z`      | A release of the base. Start projects from one: `git clone --branch vX.Y.Z ...`                                                     |
| `base-v1.0.0` | The point where the base was extracted from the first project (history anchor). Not a release: start from `v1.0.0` or later instead |

- **Patch** (`v1.0.1`): fixes and docs; merge it into a project without changes on your side.
- **Minor** (`v1.1.0`): new features that stay compatible.
- **Major** (`v2.0.0`): a change that forces projects to adapt (for example renaming the npm scope);
  the CHANGELOG says what to do.

## Documentation

| Need                                               | Read                                                                                     |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Start a project from this base                     | [new-project-from-base](docs/guides/new-project-from-base.md)                            |
| How the code is organized                          | [architecture](docs/architecture.md)                                                     |
| What is done and what is pending                   | [status](docs/status.md)                                                                 |
| Why each decision was taken                        | [decisions (ADRs)](docs/decisions/)                                                      |
| Coding, naming, API, errors, tests, security, a11y | [standards](docs/standards/), [definition of done](docs/standards/definition-of-done.md) |
| Deploy, rotate secrets, roll back                  | [deploy](docs/guides/deploy.md)                                                          |
| Seed, password link, index sync                    | [admin commands](docs/guides/admin-commands.md)                                          |
| CI, checks and branch protection                   | [CI and branch protection](docs/guides/ci-and-branch-protection.md)                      |
| Work with the AI agents and skills                 | [AI workflow](docs/guides/ai-workflow.md)                                                |
| Your project's domain (rules, data model, screens) | [docs/domain](docs/domain/)                                                              |
| Terms and their code names                         | [glossary](docs/glossary.md)                                                             |

## Working with AI

The repository is set up for [Claude Code](https://claude.com/claude-code). `CLAUDE.md` holds the
critical rules and the docs map the agents read; `.claude/` holds the agents, skills, rules by folder
and hooks (for example, one that blocks reading `.env` files).

The usual cycle is `/iterate <request>`: the **planner** writes small tasks with acceptance criteria
(read-only), you approve them, the **developer** implements each task and the **tester** verifies it
against the [definition of done](docs/standards/definition-of-done.md). Smaller entry points:
`/plan-task`, `/implement`, `/new-module`, `/test`, `/owasp-review`, `/adr`, `/commit`. Details in the
[AI workflow guide](docs/guides/ai-workflow.md).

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
