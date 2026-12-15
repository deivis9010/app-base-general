# Start a new project from this base

How to create a project from `app-base-general`, rename what belongs to the base and, later, bring in
fixes of the base. Follow the steps in order.

## 1. Create an empty repository

On GitHub, create a new repository **without** README, license or `.gitignore` (it must be empty, so
the first push is the base's history). Public or private, as the project needs.

Do **not** use GitHub's **Use this template** button: a repository created that way shares no history
with the base, so step 5 (pulling base fixes with `git merge`) cannot work.

## 2. Clone the base and push it to the new repository

Start from a release tag (the latest is in the [CHANGELOG](../../CHANGELOG.md)), so you know which
version of the base the project began from:

```bash
git clone --branch vX.Y.Z https://github.com/deivis9010/app-base-general <name>
cd <name>
git switch -c main          # the tag is a detached commit; make it the project's main
git remote rename origin base
git remote add origin <new-url>
git push -u origin main
```

`base` stays as a second remote, used only to fetch fixes of the base (step 5).

## 3. Repository settings and ruleset

Set the repository security settings and apply the `main` ruleset as the
[CI guide](ci-and-branch-protection.md) explains. Apply the ruleset after the first push and after the
workflows have run once on a pull request, so the required checks exist. From then on, every change
goes through a pull request.

## 4. Rename what belongs to the base

Do it in a branch and a pull request. Search for leftovers with
`git grep -niE "my app|app-base-general|app-api|app-mongo"`.

- [ ] Root `package.json`: `name` and `description`.
- [ ] App name and tagline (`app.name`, `app.tagline`) and the home and admin texts in
      `apps/web/src/i18n/es.ts` and `en.ts`.
- [ ] `apps/web/index.html` `<title>`, `apps/web/public/manifest.webmanifest` (`name`, `short_name`,
      `description`, colors) and the icons (sources and how to rasterize them in
      `apps/web/assets/icons/README.md`).
- [ ] Swagger title in `apps/api/src/core/bootstrap/configure-app.ts`.
- [ ] `CLAUDE.md` (title and description) and `README.md`.
- [ ] `docs/glossary.md` (the project's terms) and `docs/domain/` (rules, data model, screens).
- [ ] `render.yaml`: the service `name`.
- [ ] Database names in `apps/api/.env.example` (`MONGODB_URI` and `MONGODB_TEST_URI`) and the test
      database prefix in `apps/api/test/helpers/set-test-env.ts`.
- [ ] `docker-compose.yml`: `container_name`.
- [ ] The Cloudflare Pages project name, chosen when it is created ([deploy guide](deploy.md)).
- [ ] Owner and repository in `SECURITY.md` and `.github/ISSUE_TEMPLATE/*.yml`.
- [ ] `LICENSE`: the copyright holder (or another license).
- [ ] `CHANGELOG.md` (start the project's own history) and `docs/status.md` (the project's phase).
- [ ] The example organization roles (`admin`, `member`) in `packages/contracts/src/domain/roles.ts`,
      their texts (`roles.*`) and `apps/web/src/app/role-labels.ts`, once the domain roles are known.

Keep the npm scope `@app`: the workspace packages are private and never published, so renaming it only
adds noise to every import and to future merges from the base.

Domain code goes in `apps/api/src/modules/`, `apps/web/src/features/` and
`packages/contracts/src/domain/`; the generic code in `core/` and `common/` never imports it
([ADR 0004](../decisions/0004-generic-domain-boundary.md)). Scaffold modules with `/new-module`.

For the first deploy, follow the [deploy guide](deploy.md).

## 5. Optional: bring in later fixes of the base

When the base publishes a release you want (read its [CHANGELOG](../../CHANGELOG.md) first; a major
version says what to adapt):

```bash
git fetch base --tags
git switch -c chore/merge-base-vX.Y.Z
git merge vX.Y.Z
# resolve conflicts, keeping the project's names and domain
npm ci && npm run check && npm test
git push -u origin chore/merge-base
```

Open a pull request and merge it with a **merge commit**, not squash: the merge commit records which
base commits are already in the project, so the next merge only brings the new ones.
The `main` ruleset allows merge commits (`allowed_merge_methods`); keep it that way.

This works only because the project was cloned from the base (step 2). A repository created with
**Use this template** has unrelated history and the merge fails or conflicts everywhere.
