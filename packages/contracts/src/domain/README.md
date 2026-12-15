# Domain contracts

The domain contracts of the project built on this base go here: organization roles and the request
and response shapes that the domain modules (`apps/api/src/modules/`) and features
(`apps/web/src/features/`) share.

- Published as the `@app/contracts/domain` entry point.
- Code here may import `../core`; `src/core` never imports from here (ESLint enforces it, see
  [ADR 0004](../../../../docs/decisions/0004-generic-domain-boundary.md)).
- `roles.ts` holds example roles (`admin`, `member`). Replace them with the roles of your domain.
- Everything here ends up in the public web bundle: nothing internal or secret.
