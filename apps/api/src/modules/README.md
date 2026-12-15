# Domain modules

The domain modules of the project built on this base go here, one folder per resource
(`apps/api/src/modules/<name>/`), with the same layers as the reference module `src/core/example/`:
controller, service, repository, schema and DTOs. Scaffold them with the `/new-module` skill.

- Code here may import `core/`, `common/` and `@app/contracts/domain`.
- `core/` and `common/` never import from here (ESLint enforces it, see
  [ADR 0004](../../../../docs/decisions/0004-generic-domain-boundary.md)).
- Register each module in `src/app.module.ts`.
