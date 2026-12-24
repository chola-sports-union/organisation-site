# Contributing to Chola FC

Thank you for contributing to the Chola FC public website. These standards apply to developers, maintainers and AI-assisted contributions to `organisation-site`.

## 1. Before starting

- Work on an assigned GitHub issue. For a new feature or bug, use the appropriate issue template and agree on the scope and acceptance criteria with the maintainer.
- Read [the coding and design guidelines](../docs/development-guidelines.md) and follow existing architecture. For substantial changes, agree on the design first and use the repository's OpenSpec process where appropriate.
- This repository is a public frontend. Player registration, authentication, attendance and persistent application data belong in the separate `sports-engine` backend. Do not introduce serverless backend code here without approval.
- Never commit secrets, real player data or production credentials. Public issues, PRs and screenshots must not expose personal information.

## 2. Local setup

Use the project's existing Node.js/npm toolchain and committed lockfile. From the repository root:

```sh
npm ci
npm run dev
npm run build
```

Ask the maintainer for any required development configuration. Use non-production data and endpoints for tests; Vite variables with a `VITE_` prefix are exposed to the browser and must not contain secrets. Never test against the live jersey-order webhook or submit real registrations without approval.

## 3. Branch naming

Start from an up-to-date `main`, and create one branch per issue or coherent change.

```sh
git switch main
git pull --ff-only origin main
git switch -c feature/player-fee-calculator
```

Use lowercase kebab-case: `type/short-description`. Include an issue number when useful, for example `fix/42-mobile-navbar-overflow`.

| Type | Example |
| --- | --- |
| New feature | `feature/player-fee-calculator` |
| Bug fix | `fix/mobile-navbar-overflow` |
| Improvement | `enhancement/jersey-order-layout` |
| Refactoring | `refactor/form-validation` |
| Documentation | `docs/update-readme` |
| Maintenance | `chore/update-dependencies` |
| Urgent fix | `hotfix/payment-submission` |

Avoid vague names such as `test`, `updates` and `new-branch`. Do not push directly to `main`, force-push shared branches or alter repository protections.

## 4. Commit and PR naming

Use Conventional Commits-style messages: `type(scope): short description`. Scope is optional when it adds no information. Use an imperative verb and avoid vague messages such as "updated code" or "final fix".

| Type | Example |
| --- | --- |
| feat | `feat(fees): add player fee calculator` |
| fix | `fix(navbar): resolve mobile menu overflow` |
| refactor | `refactor(jersey): simplify pricing calculation` |
| style | `style: format component code` (formatting only) |
| docs | `docs: update contribution guidelines` |
| test | `test(fees): verify discount calculations` |
| chore | `chore: update dependencies` |
| perf | `perf(gallery): optimize image loading` |

Keep commits focused. Review `git diff` and `git status` before committing. PR titles follow the same format as commits, e.g. `feat(fees): add player fee calculator`. Explain what changed and why in the PR body, not just the implementation details.

## 5. Code and UI quality

The [coding and design guidelines](../docs/development-guidelines.md) cover naming, TypeScript, components, responsive UI, accessibility, privacy, error handling and AI-assisted changes. Follow them for every change. Do not rewrite unrelated code or modify shared navigation, pricing, payment details, integrations, or dependencies without prior agreement.

## 6. Testing and PR submission

- Run `npm run build` for source/configuration changes and resolve errors before opening a PR. For docs-only PRs, report why a build is not applicable.
- For UI changes, verify mobile, tablet and desktop layouts and relevant keyboard interactions; add before/after screenshots using test data.
- Exercise the affected happy path, invalid input, error/empty states and relevant existing features. For pure documentation, check links and examples.
- If a check cannot be run, disclose it and explain why. Do not mark checks as passed without actually running them.
- Link the assigned issue, explain the impact and any limitations, and fill out the [pull request template](PULL_REQUEST_TEMPLATE.md). Keep PRs small, focused and reviewable.
- Push to your feature branch and open a PR targeting `main`:

```sh
git add <changed-files>
git commit -m "feat(fees): add player fee calculator"
git push -u origin feature/player-fee-calculator
```

## 7. Review and merge

1. Request review from the code owner, @Gowreesh10.
2. Respond to feedback and push fixes to the same branch. New reviewable commits can invalidate approvals.
3. Resolve review threads only when feedback is addressed. Wait for the code-owner approval and any required checks.
4. After approval, an authorized contributor may **squash and merge** via GitHub. Do not bypass the rules, merge unfinished work, or change the approved code before merging.
5. Confirm the deployment and affected functionality after merge. Report regressions immediately.

The maintainer is responsible for production decisions and repository settings. The documented workflow applies even if administrative bypass access exists.

## 8. Automation roadmap

The current package exposes `npm run dev` and `npm run build`. The remaining checks below are planned, not currently required commands. Introduce them through separate reviewed PRs, baseline existing issues and then require passing checks on `main`.

| Tool | Purpose | Priority |
| --- | --- | --- |
| GitHub Actions | Run reproducible PR builds | High |
| ESLint | Find coding problems | High |
| TypeScript type check | Validate types | High |
| Prettier | Consistent formatting | High |
| Commitlint | Validate commit conventions | Medium |
| Vitest | Unit and business-logic tests | Medium |
| Playwright | Browser and regression tests | Later |

For questions or exceptions, contact @Gowreesh10 before starting or expanding the scope.
