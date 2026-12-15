# Domain features

The domain features of the project built on this base go here, one folder per feature
(`apps/web/src/features/<name>/`): pages, components, hooks and the HTTP calls of that feature. The
`/new-module` skill can scaffold one next to its API module.

- Code here may import `core/` and `@app/contracts/domain`.
- `core/` never imports from here (ESLint enforces it, see
  [ADR 0004](../../../../docs/decisions/0004-generic-domain-boundary.md)).
- Visible text goes to the i18n files (`src/i18n/es.ts` and `en.ts`), never inline.
- Register the routes in `src/app/router.tsx`.
