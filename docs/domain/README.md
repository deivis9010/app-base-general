# Domain

The domain of the project built on this base. It is the source the `planner` reads before planning
domain features. Terms and code names: [glossary](../glossary.md).

This file starts as an empty template. Fill each section with the project's own domain, in English,
and split a section into its own file in this folder when it grows (for example `rules.md`,
`data-model.md`, `screens.md`), linking it from the table below.

Markers: **[D]** decided with the product owner · **[P]** proposed, may change when built.
When a proposal is confirmed or changed during an iteration, update the marker here.

| Document | Content                                     |
| -------- | ------------------------------------------- |
| —        | Add one row per domain document you create. |

## Context

_Who uses the app, what they do today without it and what problem it solves. Two to five bullets._

## MVP scope

_**In:** the features of the first version. **Out:** what the app deliberately does not do (mark each
item [D] or [P])._

## Roles

_One row per role: code name (camelCase, as in `packages/contracts/src/domain/roles.ts`), whether it
has an account, and who holds it. `superAdmin` is the generic platform role and is always there._

| Role         | Account | Who            |
| ------------ | ------- | -------------- |
| `superAdmin` | Yes     | Platform owner |
| `admin`      | Yes     | _Example role_ |
| `member`     | Yes     | _Example role_ |

## Permissions

_A table of actions by role ("own organization", "with reason", "—"). Every API route maps to one
row through its access policy._

## Rules

_The business rules the services enforce: limits, deadlines, states and their transitions, what
needs a reason or an approval, and which rule a unique index protects._

## Data model

_Collections, their fields and indexes, what is stored and what is computed, and which writes need
a transaction. Every organization resource carries `organizationId`._

## Screens

_Public and admin screens, the key journeys and phone-first decisions._

## Open questions

_Questions pending an answer from the product owner, numbered so a plan can cite them._
