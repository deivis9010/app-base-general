# Glossary

The conversation happens in Spanish; code always uses the English name in this table. Add the terms
of your domain here as you introduce them, before naming them in code.

| Term (es)             | Code name             | Meaning                                             | Example                    |
| --------------------- | --------------------- | --------------------------------------------------- | -------------------------- |
| Organización          | `Organization`        | Generic tenant of the platform                      | A company, a club, a team  |
| Membresía             | `Membership`          | An account's role in one organization, maybe scoped | `admin` in an organization |
| Usuario / cuenta      | `User`                | A person who can sign in                            | —                          |
| Bitácora              | `AuditLog`            | Who changed what, when and why                      | —                          |
| Bitácora de seguridad | `AuditLog` (`auth.*`) | Sign ins, sign outs and failures; kept 365 days     | `auth.login.failed`        |
| Ejemplo               | `Example`             | Reference resource that shows the layered pattern   | —                          |

## Roles

| Term (es)     | Code name    | Who                                                     |
| ------------- | ------------ | ------------------------------------------------------- |
| Super admin   | `superAdmin` | Platform owner, global                                  |
| Administrador | `admin`      | Example organization role; administers its organization |
| Miembro       | `member`     | Example organization role                               |
| Visitante     | `visitor`    | Anyone without an account; sees the public pages        |

The organization roles (`admin`, `member`) are examples in `packages/contracts/src/domain/roles.ts`;
replace them with the roles of your domain.
