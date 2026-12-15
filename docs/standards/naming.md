# Naming standard

All names are in English. Domain terms use the code name from [glossary.md](../glossary.md).

| Thing                      | Convention                            | Example                                         |
| -------------------------- | ------------------------------------- | ----------------------------------------------- |
| Files and folders          | `kebab-case`                          | `team-entry.service.ts`, `audit-log/`           |
| Nest files                 | `<name>.<kind>.ts`                    | `teams.controller.ts`, `create-team.dto.ts`     |
| React components           | `PascalCase.tsx`                      | `ProjectsTable.tsx`                             |
| React hooks                | `useCamelCase.ts`                     | `useCurrentUser.ts`                             |
| Classes, types, interfaces | `PascalCase`, no `I` prefix           | `TeamEntry`, `CreateTeamDto`                    |
| Variables and functions    | `camelCase`, verbs for functions      | `findActiveProjects()`                          |
| Booleans                   | `is`, `has`, `can` prefix             | `isApproved`, `canEditProject`                  |
| Constants                  | `UPPER_SNAKE_CASE` for true constants | `MAX_PROJECT_MEMBERS`                           |
| Error codes                | `UPPER_SNAKE_CASE`, subject first     | `INVOICE_ALREADY_PAID`                          |
| MongoDB collections        | plural `camelCase`                    | `teamEntries`, `auditLogs`                      |
| REST routes                | plural `kebab-case` nouns             | `/api/projects/:projectId/tasks`                |
| i18n keys                  | dotted `camelCase` by area            | `projects.title`, `errors.INVOICE_ALREADY_PAID` |
| Test files                 | same name plus `.spec.ts`             | `team-entry.service.spec.ts`                    |
| Branches                   | `type/short-description`              | `feat/project-tasks`, `fix/invoice-totals`      |
| Commits                    | Conventional Commits                  | `feat(api): add project tasks`                  |

Avoid abbreviations except well-known ones (`id`, `dto`, `url`). Domain abbreviations are for display
only, not for code: `quantity`, not `qty`.
