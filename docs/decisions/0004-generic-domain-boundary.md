# 0004 — Boundary between generic and domain code

- Status: accepted
- Date: 2026-11-26

## Context

The generic part of the repository (auth, users, organizations, audit log, CI, agents) is meant to be
reused as a base for several projects. If generic code depends on domain code, reusing it becomes a
refactor instead of a copy.

## Decision

- Generic code lives in `core/` and `common/` (API and web) and in `packages/contracts/src/core`.
- Domain code lives in `apps/api/src/modules/`, `apps/web/src/features/` and
  `packages/contracts/src/domain`.
- Generic code never imports domain code. Domain code may import generic code.
- ESLint (`@typescript-eslint/no-restricted-imports` in `eslint.config.mjs`) fails the lint when the rule
  is broken.
- The generic organization is the project's tenant. Memberships are `{ organizationId, role, scope? }`; `scope`
  is generic (`{ type: 'project', id }`) and the domain gives it meaning.

## Alternatives considered

- **Build the base first, without a project:** its design would be guessed, not tested by a real project.
- **No enforced boundary, only a convention:** it erodes quickly, especially with AI-generated code.
- **`eslint-plugin-boundaries`:** more powerful, but path patterns are enough for now.

## Consequences

- Reusing the base is mostly copying folders.
- Generic features sometimes need an extension point (like `scope`) instead of a direct domain reference.
