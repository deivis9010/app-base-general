# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [1.0.1] - 2026-12-14

### Added

- README sections: where the base comes from, versions and tags, a documentation map and how to work
  with the AI agents.
- The new-project guide starts from a release tag and merges base updates by tag.

## [1.0.0] - 2026-12-14

Base extracted from the first project at `base-v1.0.0`, with its domain removed.

### Added

- Monorepo with npm workspaces, strict TypeScript, ESLint (no `any`, generic/domain boundary),
  Prettier, husky, lint-staged and commitlint, and a local MongoDB replica set with Docker Compose.
- API base (NestJS): validated configuration, coded errors, structured logs, HTTP security, MongoDB
  with query hardening, health check, OpenAPI in development and a reference layered `example` module.
- Web base (React + Vite + Bootstrap): typed i18n es/en, HTTP client with token refresh, public and
  admin layouts, accessibility defaults and an installable PWA manifest with neutral icons.
- Shared contracts package (`@app/contracts/core` and `@app/contracts/domain`) with error codes,
  pagination, auth and organization shapes, and example organization roles.
- CI and supply chain: GitHub Actions (quality, tests, build), CodeQL, `npm audit`, gitleaks,
  dependency review, Dependabot, the `main` ruleset as code, issue forms and a security policy.
- Auth, users, organizations with roles registered by the app, and an append-only audit log, with
  sign in, my account, password change and reset by link in the web, plus `seed`, `password-link`
  and `sync-indexes` commands.
- Demo deploy on Cloudflare Pages (with an `/api` proxy and security headers), Render and MongoDB Atlas.
- AI tooling: `CLAUDE.md`, project docs, ADRs, standards, and Claude Code agents, skills, rules and hooks.
